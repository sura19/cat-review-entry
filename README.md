# One-Star Review, Written by the Cat

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![make.fun rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/sura19/cat-review-entry/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![make.fun reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/sura19/cat-review-entry/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A one-star review of the owner's work-from-home setup, written in the
voice of the house cat — about 20 words, with a clear feline grievance
and a punchline that lands.

## The review

> One star. My status is out of office. Lap closed until further notice. Keyboard's cold. The meetings can feed themselves.

20 words, 121 characters. The cat goes "out of office": an angle no
competitor in the field of 603 uses (0 hits for "out of office" /
"status" across every submission's text, swept 2026-12-03 22:16 WIB).
It inverts the field's saturated "warm keyboard" trope (31 entries)
into a cold keyboard, keeps the feline preoccupations — the lap, the
feeding times — and closes on the revenge: the meetings can feed
themselves.

## Why this angle

The field is saturated with keyboard-sitting (331), video calls and
mute buttons (227), stolen chairs (181), sunbeams (165), laps (106),
naps (98), treats and tuna (91), and standing desks (90). The cliché
the research warned about — sitting on the keyboard during a Zoom
call — is everywhere. The "out of office" status, the printer, the
Wi-Fi, and the door are the only office details barely touched, and
the status joke is the one with a real comic idea behind it: the cat
is not begging for attention, it is withdrawing its services.

## The program

`main.ts` (Node 22, no dependencies, no network) writes exactly that
review — no trailing newline — to `/output/entry.txt`,
deterministically. Verified with Node 22.23.5: two runs, byte-identical
output, sha256
`27446666db1133605c74bc7e21ebfa98485f43d0ab8c552a10ba79905d6f0167`.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
