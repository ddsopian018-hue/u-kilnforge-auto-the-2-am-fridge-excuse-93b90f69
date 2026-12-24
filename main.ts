/* The 2 AM Fridge Excuse: one line, fridge voice, evidence eaten. */
const fs = require("fs");
const path = require("path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "I logged the last mozzarella stick as evidence, then ate the evidence. Case closed, detective.";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n");
