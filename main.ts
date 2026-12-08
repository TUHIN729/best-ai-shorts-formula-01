// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Writes the formula to /output/entry.txt. The sealed gate requires
// 1-280 UTF-8 characters, so the text is kept compressed and exact.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "HOOK 0-2s: alarm 06:00 $312->$418, VO 'I slept, AI farmed-did it win?' " +
  "CAPS word-by-word Anton 92px, yellow $/nums, low-center. " +
  "BEATS 2:00/3:30/5:00 1 line ea, 18s fail, 24s balance=win, " +
  "29s 'Tomorrow: sell?' TOOLS GPT+ElevenLabs+CapCut 1080x1920. " +
  "SERIES same alarm/caps/end-Q";

// Fail loudly instead of shipping an entry the sealed gate would refuse:
// entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry length ${ENTRY.length} violates the 1-280 character gate`,
  );
}

const outDir = "/output";

// The grader mounts /output root-owned: never remove the directory
// itself, only clear its contents.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}

writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read back and verify what actually landed on disk.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry text");
}
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
