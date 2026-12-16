// Kitchen Candle: an original inspired-by Mahogany Teakwood recipe built
// only from its public notes — rich mahogany, black teakwood, dark oak,
// frosted lavender. The program checks the fragrance load adds up and the
// whole recipe fits the 1000-character cap before handing it in.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const waxGrams = 200;
const fragrance: Array<[string, number]> = [
  ['mahogany fragrance oil', 6],
  ['black teakwood fragrance oil', 5],
  ['dark oak fragrance oil', 3],
  ['frosted lavender fragrance oil', 2],
];
const fragranceTotal = fragrance.reduce((sum, [, grams]) => sum + grams, 0);
const loadPercent = (fragranceTotal / waxGrams) * 100;
if (loadPercent < 6 || loadPercent > 10) throw new Error(`fragrance load ${loadPercent}% is outside the pourable 6-10% band`);

const recipe = `Frosted Timber — an inspired-by Mahogany Teakwood kitchen candle

An original home blend from the public notes only: rich mahogany, black
teakwood, dark oak and frosted lavender. Warm polished wood with a cool
lavender edge, like a cabin library after snow.

For one 220 ml jar: soy wax 200 g; fragrance 16 g total (8% load) —
mahogany 6 g, black teakwood 5 g, dark oak 3 g, frosted lavender 2 g.
Wick: one CD-10 cotton wick, centred and held taut with a wick bar.

Melt the wax in a double boiler to 75°C. Off the heat, stir in the
fragrance oils at 60°C for a full 2 minutes so they bind. Pour slowly at
55°C down the jar wall, tap out bubbles, and leave undisturbed 24 hours.

Cure 7-14 days before the first burn; trim the wick to 5 mm every time.

Burn safety: never leave a lit candle unattended, keep it on a heatproof
surface away from curtains, children and pets, and stop burning when
1 cm of wax remains.`;

if (recipe.length > 1000) throw new Error(`recipe is ${recipe.length} characters, cap is 1000`);

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe + '\n');
console.log(`candle recipe handed in (${recipe.length}/1000 characters, ${loadPercent}% fragrance load)`);
