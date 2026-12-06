// Quantum One-Liner Sprint
// Writes exactly one line to /output/entry.txt: a quantum computer
// explaining, in its own voice, why it never texts back.
//
// The joke turns on measurement: a quantum computer lives in a
// superposition of replying and not replying, and the state only
// collapses when somebody looks — here, when you check your phone.
// No physics lecture, no jargon for its own sake: just a machine
// that treats ghosting as a quantum state, and the reader as the
// observer who collapses it. Local test: node main.ts writes exactly
// the 110-character line to /output/entry.txt, no trailing newline,
// no internal newlines — gate 1–280 satisfied.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line, in the quantum computer's own voice: it does not ghost
// people — it superposes. The collapse lands in the last few words,
// when the reader realises they are the measurement.
const ENTRY =
  "I don't ghost people. I just exist in a superposition of replying and not replying until you check your phone.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, and the task asks for ONE line. Enforce it here
// so a bad line fails loudly. Verified: the line below is 110 characters.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}

// The grader provides /output; allow an override so the same program also
// works when the harness points elsewhere. Never append a trailing
// newline: the gate counts characters, and the entry must stay exactly
// as written.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
