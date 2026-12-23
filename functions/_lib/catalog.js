// SAMPLE catalogue for the concept demo. Generic product descriptions,
// fictional SKUs and illustrative prices. Not Frontier Dental data.
// usage = sample assumption: units used per dental chair per week.
export const CATALOG = [
  { sku: "SMP-1001", name: "Nitrile exam gloves, powder-free, Small", unit: "box of 100", price: 9.5, usage: 1.5, keywords: ["nitrile", "glove", "gloves", "exam", "small", "s"] },
  { sku: "SMP-1002", name: "Nitrile exam gloves, powder-free, Medium", unit: "box of 100", price: 9.5, usage: 1.5, keywords: ["nitrile", "glove", "gloves", "exam", "medium", "med", "m"] },
  { sku: "SMP-1003", name: "Nitrile exam gloves, powder-free, Large", unit: "box of 100", price: 9.5, usage: 1.5, keywords: ["nitrile", "glove", "gloves", "exam", "large", "l"] },
  { sku: "SMP-1004", name: "Latex exam gloves, powder-free, Medium", unit: "box of 100", price: 8.75, usage: 1.5, keywords: ["latex", "glove", "gloves", "exam", "medium", "m"] },
  { sku: "SMP-1010", name: "Ear-loop face masks, Level 3", unit: "box of 50", price: 12.0, usage: 1, keywords: ["mask", "masks", "face", "earloop", "ear", "loop", "level", "3", "astm"] },
  { sku: "SMP-1011", name: "Ear-loop face masks, Level 2", unit: "box of 50", price: 10.0, usage: 1, keywords: ["mask", "masks", "face", "earloop", "ear", "loop", "level", "2"] },
  { sku: "SMP-1020", name: "Patient bibs, 2-ply tissue + 1-ply poly, Blue", unit: "case of 500", price: 34.0, usage: 0.15, keywords: ["bib", "bibs", "patient", "blue", "towel", "napkin"] },
  { sku: "SMP-1021", name: "Patient bibs, 2-ply tissue + 1-ply poly, White", unit: "case of 500", price: 34.0, usage: 0.15, keywords: ["bib", "bibs", "patient", "white", "towel", "napkin"] },
  { sku: "SMP-1030", name: "Saliva ejectors, Blue tip", unit: "bag of 100", price: 6.25, usage: 0.8, keywords: ["saliva", "ejector", "ejectors", "se", "blue", "suction"] },
  { sku: "SMP-1031", name: "Saliva ejectors, Clear tip", unit: "bag of 100", price: 6.25, usage: 0.8, keywords: ["saliva", "ejector", "ejectors", "se", "clear", "suction"] },
  { sku: "SMP-1032", name: "High-volume evacuator (HVE) tips, vented", unit: "bag of 100", price: 14.5, usage: 0.5, keywords: ["hve", "high", "volume", "evacuator", "evacuation", "tip", "tips", "suction", "vented"] },
  { sku: "SMP-1040", name: "Prophy paste, Mint, Medium grit", unit: "cup pack of 200", price: 29.0, usage: 0.25, keywords: ["prophy", "paste", "mint", "medium", "grit", "polish", "cups", "200"] },
  { sku: "SMP-1041", name: "Prophy paste, Mint, Coarse grit", unit: "cup pack of 200", price: 29.0, usage: 0.25, keywords: ["prophy", "paste", "mint", "coarse", "grit", "polish", "cups", "200"] },
  { sku: "SMP-1042", name: "Prophy angles, disposable, soft cup", unit: "bag of 144", price: 39.0, usage: 0.3, keywords: ["prophy", "angle", "angles", "disposable", "dpa", "cup", "soft"] },
  { sku: "SMP-1050", name: "Self-seal sterilization pouches, 3.5 x 10 in", unit: "box of 200", price: 11.0, usage: 0.6, keywords: ["sterilization", "sterilisation", "steri", "pouch", "pouches", "self", "seal", "3.5", "10", "3.5x10"] },
  { sku: "SMP-1051", name: "Self-seal sterilization pouches, 5.25 x 10 in", unit: "box of 200", price: 13.0, usage: 0.4, keywords: ["sterilization", "sterilisation", "steri", "pouch", "pouches", "self", "seal", "5.25", "10", "5.25x10"] },
  { sku: "SMP-1052", name: "Sterilization indicator strips, Class 5", unit: "box of 250", price: 42.0, usage: 0.1, keywords: ["indicator", "strip", "strips", "integrator", "class", "5", "sterilization", "steam"] },
  { sku: "SMP-1060", name: "Surface disinfectant wipes, large canister", unit: "canister of 160", price: 13.5, usage: 0.7, keywords: ["disinfectant", "wipes", "wipe", "surface", "cavi", "canister", "cleaning"] },
  { sku: "SMP-1061", name: "Surface disinfectant spray, 32 oz", unit: "bottle", price: 15.0, usage: 0.3, keywords: ["disinfectant", "spray", "surface", "32", "oz", "bottle", "cleaning"] },
  { sku: "SMP-1070", name: "Universal composite, shade A2, syringe 4 g", unit: "syringe", price: 32.0, usage: 0.4, keywords: ["composite", "a2", "shade", "syringe", "resin", "restorative", "filling"] },
  { sku: "SMP-1071", name: "Universal composite, shade A3, syringe 4 g", unit: "syringe", price: 32.0, usage: 0.3, keywords: ["composite", "a3", "shade", "syringe", "resin", "restorative", "filling"] },
  { sku: "SMP-1072", name: "Flowable composite, shade A2, 2 x 2 g", unit: "pack", price: 38.0, usage: 0.2, keywords: ["flowable", "composite", "a2", "shade", "resin"] },
  { sku: "SMP-1073", name: "Universal bonding agent, 5 ml bottle", unit: "bottle", price: 79.0, usage: 0.1, keywords: ["bond", "bonding", "adhesive", "agent", "universal", "5ml", "ml"] },
  { sku: "SMP-1074", name: "Etchant gel, 37% phosphoric acid", unit: "pack of 4 syringes", price: 18.0, usage: 0.15, keywords: ["etch", "etchant", "gel", "phosphoric", "acid", "37"] },
  { sku: "SMP-1080", name: "Alginate impression material, fast set", unit: "1 lb bag", price: 14.0, usage: 0.3, keywords: ["alginate", "impression", "fast", "set", "bag", "lb"] },
  { sku: "SMP-1081", name: "VPS impression material, light body", unit: "pack of 2 x 50 ml", price: 45.0, usage: 0.15, keywords: ["vps", "pvs", "impression", "light", "body", "wash", "polyvinyl"] },
  { sku: "SMP-1090", name: "Cotton rolls, #2 medium", unit: "box of 2000", price: 16.0, usage: 0.2, keywords: ["cotton", "roll", "rolls", "2", "medium", "#2"] },
  { sku: "SMP-1091", name: "Gauze sponges, 2 x 2 in, non-sterile", unit: "pack of 200", price: 5.5, usage: 0.6, keywords: ["gauze", "sponge", "sponges", "2x2", "2", "non", "sterile"] },
  { sku: "SMP-1100", name: "Topical anesthetic gel, cherry, 1 oz", unit: "jar", price: 9.0, usage: 0.3, keywords: ["topical", "anesthetic", "anaesthetic", "gel", "cherry", "benzocaine", "numbing"] },
  { sku: "SMP-1101", name: "Disposable needles, 27G short", unit: "box of 100", price: 18.0, usage: 0.3, keywords: ["needle", "needles", "27g", "27", "gauge", "short", "injection"] },
  { sku: "SMP-1102", name: "Disposable needles, 30G short", unit: "box of 100", price: 18.0, usage: 0.3, keywords: ["needle", "needles", "30g", "30", "gauge", "short", "injection"] },
  { sku: "SMP-1110", name: "Air/water syringe tips, disposable", unit: "bag of 250", price: 27.0, usage: 0.2, keywords: ["air", "water", "syringe", "tip", "tips", "3-way", "3way", "disposable"] },
  { sku: "SMP-1111", name: "Barrier film, 4 x 6 in, perforated roll", unit: "roll of 1200", price: 19.0, usage: 0.1, keywords: ["barrier", "film", "tape", "roll", "4x6", "plastic", "cover"] }
];

const SYNONYMS = {
  bx: "box", bxs: "box", boxes: "box", cs: "case", cases: "case", pk: "pack", pkt: "pack",
  gloves: "glove", masks: "mask", bibs: "bib", ejectors: "ejector", pouches: "pouch",
  wipes: "wipe", rolls: "roll", needles: "needle", tips: "tip", med: "medium", lg: "large", sm: "small",
  "steri": "sterilization", sterilisation: "sterilization", anaesthetic: "anesthetic", pvs: "vps"
};

export function tokens(s) {
  return String(s).toLowerCase()
    .replace(/(\d)\s*x\s*(\d)/g, "$1x$2")
    .split(/[^a-z0-9.#x]+/)
    .map(t => t.replace(/^\.+|\.+$/g, ""))
    .filter(Boolean)
    .map(t => SYNONYMS[t] || t);
}

const STOP = new Set(["the", "and", "of", "for", "a", "an", "box", "case", "pack", "bag", "x", "qty", "please", "need", "more",
  "free", "powder", "disposable", "self", "seal", "non", "in", "oz", "ml"]);

// Words that describe a variant (size, colour, grit) but never identify a product on their own:
// they only break ties once a line already matches on a product word.
const VARIANT_ONLY = new Set(["blue", "white", "clear", "mint", "cherry", "short", "soft", "fast", "set", "light", "body",
  "level", "shade", "small", "medium", "large", "s", "m", "l", "coarse", "grit", "2", "3", "10", "200", "500"]);

export function topCandidates(line, n = 3) {
  const tk = tokens(line).filter(t => !STOP.has(t));
  if (!tk.length) return [];
  const scored = CATALOG.map(p => {
    const kw = new Set([...p.keywords, ...tokens(p.name)]);
    let core = 0, variant = 0;
    const matched = new Set();
    for (const t of tk) {
      if (!kw.has(t)) continue;
      matched.add(t);
      if (VARIANT_ONLY.has(t)) variant += 0.4; else core += 1;
    }
    const score = core >= 1 ? core + variant : 0;
    return { sku: p.sku, score, matched: [...matched] };
  }).filter(s => s.score >= 1).sort((a, b) => b.score - a.score);
  return scored.slice(0, n);
}

const UNITS = "bx|box|boxes|cs|case|cases|pk|packs?|bags?|bottles?|syringes?|jars?|rolls?|canisters?";

// Quantity ordered (not pack size). Returns null when the line states none.
export function parseQty(line) {
  const s = " " + String(line).trim() + " ";
  const patterns = [
    /^\s(\d{1,3})\s*x\s/i,                                   // "2x saliva ejectors"
    new RegExp("^\\s(\\d{1,3})\\s+(?:" + UNITS + ")\\b", "i"), // "3 boxes gloves"
    /\s(?:x|-|:|qty)\s*(\d{1,3})\s*(?:[a-z]{1,8})?\s$/i,     // "... - 10 bx", "... x4"
    new RegExp("\\s(\\d{1,3})\\s*(?:" + UNITS + ")\\s$", "i")  // "... 2 bags"
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) { const q = parseInt(m[1], 10); if (q > 0 && q < 1000) return q; }
  }
  return null;
}

export function bySku(sku) {
  return CATALOG.find(p => p.sku === sku) || null;
}
