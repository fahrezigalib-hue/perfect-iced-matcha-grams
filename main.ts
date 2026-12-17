import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "Whisk 4g ceremonial matcha with 40g water at 75°C until frothy, no clumps. Fill a glass with 120g ice, add 150g cold milk and 12g honey syrup, then pour the matcha slowly over the back of a spoon for clean layers. Tip: a 1:10 matcha-to-water ratio keeps it vivid, never bitter; stir once before drinking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log("wrote entry.txt");
