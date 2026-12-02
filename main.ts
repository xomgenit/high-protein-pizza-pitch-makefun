import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_TEXT =
  "One kilo, 167g protein, and still a proper Friday-night pizza: stir 300g strong flour, 20g vital wheat gluten and 180g 0% Greek yogurt into a chewy crust that blisters and chars, spread 120g garlicky tomato passata, bury it under 180g mozzarella, 40g parmesan, 120g torn rotisserie chicken and 40g red onion and peppers, bake at your oven's hottest for 9 minutes until the cheese bubbles and pulls \u2014 42g protein a quarter, all from a normal weekly shop.";

const OUTPUT_PATH = "/output/entry.txt";

const charCount = [...ENTRY_TEXT].length;
if (charCount < 1 || charCount > 600 || ENTRY_TEXT.trim().length === 0) {
  throw new Error(`entry text outside gate: ${charCount} characters`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
