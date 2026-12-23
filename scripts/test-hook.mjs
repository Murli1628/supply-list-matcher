// PostToolUse hook: after Claude edits code or tests, run the test suite.
// Reads the hook payload from stdin. Silent on success; on failure it prints
// the test output to stderr and exits 2 so Claude sees the failure.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

let path = "";
try {
  const payload = JSON.parse(readFileSync(0, "utf8") || "{}");
  path = String((payload.tool_input && (payload.tool_input.file_path || payload.tool_input.path)) || "");
} catch { /* no payload: run the tests anyway */ }

const rel = path.replace(/\\/g, "/");
const relevant = !rel || /\/(functions|test)\//.test(rel) || /package\.json$/.test(rel);
if (!relevant) process.exit(0);

// False alarm: the command is a fixed string; the hook payload is never part of it.
// nosemgrep: javascript.lang.security.audit.spawn-shell-true.spawn-shell-true
const r = spawnSync("npm test", { encoding: "utf8", shell: true });
if (r.status !== 0) {
  process.stderr.write("Tests failed after this change:\n" + (r.stdout || "") + (r.stderr || ""));
  process.exit(2);
}
