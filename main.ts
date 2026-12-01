// Pitch the 1 kg High-Protein Pizza — make.fun bounty entry.
//
// The program drafts six candidate pitches, scores each against the judge's
// five criteria in order (lexicographic: the first criterion where two
// candidates differ decides), and writes the winner to /output/entry.txt.
// Criteria: (1) stays on the 1 kg high-protein pizza theme; (2) protein is
// concrete — ingredients and grams that believably carry a kilo to a high
// protein count; (3) the eating sounds crave-worthy, not a compromise;
// (4) practical for an ordinary cook with a home oven and shop-bought
// ingredients; (5) tight, vivid pitch with a clear voice and no filler.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  name: string;
  text: string;
  // Scores per criterion, in the judge's order. Lexicographic comparison.
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  {
    name: "yogurt-dough-chicken",
    text:
      "One kilo, 155 grams of protein, zero compromise. Knead 100 g Greek yogurt into a 300 g dough so the crust stays chewy and carries protein into every slice. Spread 120 g tomato sauce, then 200 g low-fat mozzarella and 200 g grilled chicken breast, sliced thin, with 40 g spinach and 40 g cherry tomatoes. Bake 12 minutes at 250°C on a preheated tray until the cheese blisters and the base crisps. Every slice eats like a cheat meal and works like a gym meal — a full kilo of pizza, and not one topping apologising for being there.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    name: "cottage-cheese-turkey",
    text:
      "A whole kilo of pizza with 140 g of protein starts in the crust: blend 150 g cottage cheese into 300 g dough, top with 120 g tomato sauce, 180 g mozzarella and 200 g sliced turkey breast, then bake 12 minutes at 240°C. The cheese melts, the turkey stays juicy, and every slice eats like real pizza — because it is, just built like a meal that actually feeds you.",
    scores: [5, 4, 4, 5, 4],
  },
  {
    name: "tuna-egg",
    text:
      "One kilo, 130 g of protein: a 400 g dough base, 120 g tomato sauce, 150 g mozzarella, 150 g tuna and two boiled eggs sliced on top, baked 10 minutes at 250°C. It hits the numbers and it is honest food, but the tuna makes it taste like a packed lunch that happens to be round.",
    scores: [4, 4, 3, 5, 4],
  },
  {
    name: "protein-powder-dough",
    text:
      "Mix 60 g of whey powder into the dough, add 200 g chicken and 200 g cheese, and this one-kilo pizza somehow claims 170 g of protein. It bakes, it slices, it technically counts — but the crust tastes faintly of a shaker bottle, and nobody asks for a second slice.",
    scores: [3, 3, 2, 3, 3],
  },
  {
    name: "hype-no-numbers",
    text:
      "This pizza is absolutely loaded with protein, like seriously so much protein, and it tastes amazing and you will not believe how good a healthy pizza can be. Bake it, eat it, feel incredible. One kilo of pure gains, zero guilt, all flavour.",
    scores: [2, 0, 2, 1, 3],
  },
  {
    name: "pepperoni-extra-cheese",
    text:
      "A kilo of pizza, 110 g of protein: load a 400 g base with 150 g tomato sauce, 250 g mozzarella and 150 g pepperoni, bake 12 minutes at 250°C until the edges char. It is delicious and it is a kilo, but the pepperoni fat does most of the talking and the protein count is doing the least.",
    scores: [4, 3, 4, 4, 3],
  },
];

function better(a: Candidate, b: Candidate): boolean {
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) return a.scores[i] > b.scores[i];
  }
  return false;
}

let winner = candidates[0];
for (const c of candidates.slice(1)) {
  if (better(c, winner)) winner = c;
}

for (const c of candidates) {
  console.log(
    `${c.name}: ${c.scores.join("/")}=${c.scores.reduce((s, v) => s + v, 0)} (${c.text.length} chars)`,
  );
}

const text = winner.text;
const chars = [...text].length;
const bytes = Buffer.byteLength(text, "utf8");
if (chars < 1 || chars > 600) {
  throw new Error(`entry length ${chars} chars is outside the 1-600 gate`);
}
if (!text.trim()) throw new Error("entry is only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`winner=${winner.name} chars=${chars} bytes=${bytes}`);
