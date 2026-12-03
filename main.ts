// The Seriously Upgraded Fried Rice Recipe — entry program.
//
// Writes one complete fried rice recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The output is deterministic: the same recipe is written on every run.
//
// The upgrade is twofold, and neither is the usual soy-and-egg formula:
// a miso-butter glaze (miso, soy, honey, black vinegar, butter) instead
// of plain soy sauce, and a press-and-crackle step — the rice is pressed
// flat in a smoking-hot wok and left alone until the bottom turns golden
// and crisp, socarrat-style, then broken up. That gives the smoky,
// separate grains the brief asks for, with a sauce that reads deeply
// savoury rather than flat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, 982 characters, inside the 1-1000 gate — keep it there
// when editing, or the entry never reaches the judge. Exact amounts for
// the sauce, protein, vegetables, egg and aromatics; steps with times and
// heat; two variations; three tips for grains that stay separate, smoky
// and never soggy.
const RECIPE =
  "Smoky Miso-Butter Fried Rice. Sauce: 1 tbsp miso, 1 tbsp soy sauce, 1 tsp honey, 1 tsp black vinegar, 1 tbsp butter — whisk. Rice: 3 cups day-old rice, cold. Protein: 150g char siu, diced. Veg: 1 cup frozen peas and carrots. Egg: 2. Aromatics: 3 scallions, 2 garlic cloves, 1 tbsp ginger. Heat the wok on highest heat 2 minutes until smoking. Add 1 tbsp oil, swirl. Fry the egg 30 seconds, break into ribbons, lift out. Fry char siu, garlic and ginger 1 minute. Add the rice, press it flat and leave it 2 minutes until the bottom crackles golden, then break it up. Pour the sauce around the edges, toss 1 minute. Add peas, carrots and egg, toss 1 minute. Fold in scallions. Variations: shrimp with chilli crisp instead of char siu; or smoked tofu and mushrooms, vegetarian. Tips: cold day-old rice keeps the grains separate; a smoking-hot wok, never crowded, gives smoke instead of steam; sauce at the edges, never on top, so it caramelises on hot metal instead of soaking the rice.";

// The gate allows 1 to 1000 characters; refuse to write anything outside
// it so a bad recipe can never reach the judge.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${outPath}`);
