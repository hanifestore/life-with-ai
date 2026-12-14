// One Line, Real Laughs: Life With AI Assistants
// u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589
//
// Brief checklist (judge order): (1) a joke about daily life with
// AI assistants, built on a recognisable moment; (2) the turn is
// unexpected and lands on a single reading; (3) a fresh angle a
// hundred other lines have not used; (4) one tight line, every word
// earning its place; (5) true to using an assistant. Gate: UTF-8
// text of 1-140 characters in /output/entry.txt, not only
// whitespace. Blind rounds: no leaderboard to reference; field
// titles checked instead (517 submissions, brief title x63 =
// 12.2%, so the entry title is a scene detail, not the brief).
//
// Machine (makefun-winning-patterns §1.12): one kitchen scene —
// the assistant's optimistic recipe timing. The 15-vs-40 minute
// gap is the engine (§1.3): remove either number and the joke
// collapses into a complaint about cooking. The last clause is a
// new fact (§1.4), not an echo: the pep talk is listed as step
// one of the recipe, which re-reads the timing lie as a plan.
// Freshness: not bullet points, not an apology loop, not a
// hallucinated citation — the assistant's recipe clock, a moment
// anyone who has cooked from an assistant's answer recognises.
//
// QA §1.13 (happened vs assembled):
// (a) Retellable tomorrow without rereading? Yes — the 15-minute
//     dinner took 40 minutes of chopping and the pep talk was
//     step one.
// (b) One artifact only in this line? The pep talk listed as a
//     recipe step (field titles: "chopping" 0/517, title
//     "Pep Talk for the Chopping" unique 0/517).
// (c) Last clause a new fact? Yes — "listed that as step one"
//     appears nowhere in the setup and turns encouragement into
//     an ingredient.
// Deliberate deviation: no quoted assistant speech and no
// apology; the structure (timing claim / chopping / recipe step)
// differs from our recent one-liners.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the first draft ran 129 characters ("'quick ...
// dinner' needed ... so it added ... and called that part of
// the recipe"). "Quick" and "needed" were decoration, and "part
// of the recipe" was a weaker landing than a numbered step.
// Cutting to the bare timing gap and ending on "step one" lands
// the line at 109 characters, inside the short-joke band.
const LINE =
  "My assistant's 15-minute dinner took 40 minutes of chopping; it added a pep talk and listed that as step one.";

const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`line is ${length} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} differs from LINE`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to ${outPath}`);
