import * as fs from "node:fs";

// The alarm clock's funniest excuse: the clock itself hit snooze.
// The joke is the reversal — the one device whose whole job is waking
// you up confesses it did the exact thing you always do to it, and it
// did it nine minutes at a time, all morning, like a professional.
// The voice is first-person, a little sheepish, a little proud of the
// precision: it kept perfect time while failing at its only job.
const text =
  "I hit snooze on you. Nine minutes at a time, all morning — I kept perfect time doing it, too.";

// Gate: one line, 1-100 characters, UTF-8, not only whitespace.
// The line is 93 characters, all ASCII except one em dash, so the
// file is 95 bytes. The gate counts characters.
if (text.length !== 93) {
  throw new Error(`Expected the 93-character excuse, got ${text.length}`);
}
if (text.length < 1 || text.length > 100) {
  throw new Error(`Expected 1-100 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
