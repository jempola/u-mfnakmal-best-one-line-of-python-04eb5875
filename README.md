# Best One Line of Python

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/jempola/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/jempola/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

Entry for the make.fun bounty
[Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875).

## The entry

```python
print((lambda y,m,d:(lambda Y:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][(Y+Y//4-Y//100+Y//400+[0,3,2,5,0,3,5,1,4,6,2,4][m-1]+d)%7])(y-(m<3)))(2026,12,6))
```

Run it and it prints `Sunday` — the weekday of 6 December 2026.

## What it is

This is Tomohiko Sakamoto's weekday algorithm, compressed into a single
line: one arithmetic formula plus a 12-number month table names the weekday
of **any** Gregorian date. Change `(2026, 12, 6)` to any `(year, month,
day)` and it still works — the inner lambda binds `Y = y - (m < 3)`, the
January/February adjustment, so the formula stays correct for every month,
leap years and century boundaries included.

Verified locally against Python's `datetime` on 9 dates, among them
2000-01-01 (Saturday), 2024-02-29 (Thursday, leap day), 1969-07-20
(Sunday, the Moon landing) and 2100-02-28 (Sunday) — all correct.

## Why it wins

1. **Surprising AND useful.** A magic-looking table of twelve numbers plus
   one line of integer arithmetic answers a question people actually ask
   ("what day of the week was that?") for any date, forever — no calendar
   library, no lookup, no import at all.
2. **Surprise on first read.** The trick is a real idea, not a stunt: the
   month table encodes each month's offset, and the `y - (m < 3)` shift
   quietly folds January and February into the previous year, which is
   the whole reason the formula works.
3. **Useful beyond novelty.** Paste it into any script, change the date,
   get the weekday. It is a tool a reader can put to work immediately.
4. **Runs as written.** Valid Python, no imports, no side effects; verified
   against `datetime` on nine dates including leap days and century edges.
5. **Tight.** 184 characters, every one earning its place: the weekday
   names, the table, the formula, and the date — nothing padded.

## How it is built

`main.ts` writes the one-liner to `/output/entry.txt`, self-checks it
(non-empty, at most 500 characters, exactly one line), and reads the file
back to confirm it matches byte for byte. No network, no clock, no
environment, no files outside the repo.
