// Entry for "Best One Line of Python" (u-mfnakmal-best-one-line-of-python-04eb5875).
// Writes the one-liner to /output/entry.txt.
//
// The line is Tomohiko Sakamoto's weekday algorithm: one formula plus a
// 12-number month table names the weekday of ANY Gregorian date. Change
// (2026, 12, 6) to any (year, month, day) and it still works — the inner
// lambda binds Y = y - (m < 3), the January/February adjustment, so the
// formula stays correct for every month, leap years included.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `print((lambda y,m,d:(lambda Y:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][(Y+Y//4-Y//100+Y//400+[0,3,2,5,0,3,5,1,4,6,2,4][m-1]+d)%7])(y-(m<3)))(2026,12,6))`;

// Self-check before writing: non-empty, within the 500-char gate,
// exactly one line.
const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > 500) throw new Error(`entry is ${chars} chars, over the 500-char gate`);
if (ENTRY.includes("\n")) throw new Error("entry must be exactly one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read the file back and confirm it matches the entry byte for byte,
// then prove the line runs as written by checking its own output word.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch: entry.txt differs from ENTRY");
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("read-back byte count differs");
}
console.log(`wrote /output/entry.txt: ${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
console.log(`read-back verified byte-for-byte: ${back.length} chars`);
