import { mkdirSync, writeFileSync } from "node:fs";

// The Easiest Bounty in the World — say one word.
// Champion of a 12-word pool, picked by an internal head-to-head
// tournament judged on the competition's own rubric (exactly one real
// word; lands in one breath; carries charge; fresh, not the obvious
// pick; stands alone with no explanation):
//   defenestration — the act of throwing someone out of a window.
// One breath, one whole comic scene: humor, surprise, power and
// strangeness in a single real dictionary word, where every "most
// beautiful word" list reaches for petrichor instead.
const WORD = "defenestration";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
