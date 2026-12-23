// Protects the public endpoint: per-visitor rate limits and a daily cap on model calls.
// Storage is a D1 database (binding DB) holding counts and a daily salt. No list text or raw IP address is stored.

export const MATCH_LIMIT = 60;    // list matches per visitor per hour
export const AI_LIMIT = 10;       // AI-backed matches per visitor per hour
export const DAILY_AI_CAP = 200;  // model calls per day for the whole demo
const HOUR = 3600, DAY = 86400;

const now = () => Math.floor(Date.now() / 1000);
const today = () => new Date().toISOString().slice(0, 10);

const ready = new WeakSet();
async function db(env) {
  if (!ready.has(env.DB)) {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS counters (key TEXT PRIMARY KEY, n INTEGER NOT NULL, expires INTEGER NOT NULL)").run();
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, value TEXT NOT NULL, expires INTEGER NOT NULL)").run();
    ready.add(env.DB);
  }
  return env.DB;
}

async function bump(d, key, expires) {
  const row = await d
    .prepare("INSERT INTO counters (key, n, expires) VALUES (?1, 1, ?2) ON CONFLICT(key) DO UPDATE SET n = n + 1 RETURNING n")
    .bind(key, expires).first();
  return row.n;
}

// Counts one request from this visitor and says whether it is within the hourly limit.
// Once a visitor is over the limit nothing more is written, so blocked traffic costs no D1 writes.
async function withinLimit(d, request, kind, limit) {
  await d.prepare("DELETE FROM counters WHERE expires < ?1").bind(now()).run();
  await d.prepare("DELETE FROM salts WHERE expires < ?1").bind(now()).run();
  // A random daily salt, so the stored key is not a plain hash of the address.
  await d.prepare("INSERT OR IGNORE INTO salts (day, value, expires) VALUES (?1, ?2, ?3)")
    .bind(today(), crypto.randomUUID(), now() + DAY).run();
  const salt = (await d.prepare("SELECT value FROM salts WHERE day = ?1").bind(today()).first()).value;
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + (request.headers.get("cf-connecting-ip") || "unknown")));
  const who = [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
  const hour = Math.floor(now() / HOUR);
  const key = `rl:${kind}:${who}:${hour}`;
  const seen = await d.prepare("SELECT n FROM counters WHERE key = ?1").bind(key).first();
  if (seen && seen.n > limit) return false;
  return await bump(d, key, (hour + 1) * HOUR) <= limit;
}

// Rules matching costs nothing extra, so it stays up without storage.
export async function allowMatch(env, request) {
  if (!env.DB) return true;
  try { return await withinLimit(await db(env), request, "match", MATCH_LIMIT); }
  catch { console.log("rate limit unavailable"); return true; }
}

// Returns null if the model may be called, else the reason it may not. Fails closed.
export async function aiBlocked(env, request) {
  if (!env.DB) return "AI limit storage not configured";
  try {
    const d = await db(env);
    if (!(await withinLimit(d, request, "ai", AI_LIMIT))) return "your AI limit for this hour is used up";
    const cap = Number(env.AI_DAILY_CAP ?? DAILY_AI_CAP);
    if (await bump(d, `cap:${today()}`, now() + 2 * DAY) > cap) return "today's AI limit for this demo is used up";
    return null;
  } catch {
    console.log("rate limit unavailable");
    return "AI limit check unavailable";
  }
}
