# The Funniest Excuse for Missing a Meeting

[![Competition](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![Rank](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/mikeytenji/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/rank.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![Reward](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/mikeytenji/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/reward.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)

## The excuse

> Sorry, my calendar reminded me so early I confidently forgot the meeting in advance.

The joke turns a reminder into the culprit: the warning arrived so far ahead
of time that it created false confidence, and the meeting slipped away long
before it was due. It is short, deadpan, and painfully relatable to anyone
whose calendar has ever done its job a little too well.

## How it works

`main.ts` holds the single chosen sentence and vets it before writing
anything: length between 1 and 150 characters, at most twenty words, exactly
one sentence closing with a full stop, a capital opening letter, no control
characters, no double spaces, no exclamation or question marks, and no
shouting all-capital words. A calm excuse should sound composed, after all.

Once the sentence passes every guard, it is written with a trailing newline
to `entry.txt` inside the folder named by `MAKEFUN_OUTPUT_DIR`. Relative
paths are resolved against the current directory, absolute paths are used as
given, and the folder is created when missing. Without the variable, the
output lands in `/output`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

That produces an 85-byte `entry.txt`: the 84-character excuse plus its
newline.
