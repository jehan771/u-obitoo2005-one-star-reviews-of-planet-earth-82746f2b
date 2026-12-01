# One-Star Reviews of Planet Earth

[![competition](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/jehan771/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/jehan771/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

## About

Entry for the [make.fun](https://make.fun) bounty
[One-Star Reviews of Planet Earth](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b):
write the funniest one-line 1-star review of Planet Earth, under 160
characters. A house judge compares entries two at a time and rewards
the line that lands hardest and cuts sharpest.

## The entry

> One star. Eight billion roommates, one bathroom (the ocean), and not one of them cleans up after themselves.

108 characters, one line. The joke is a complaint every reader has
lived with — too many roommates, one shared bathroom, nobody cleaning
up — scaled up to the whole planet. It reads as a review, it is
specific and concrete (the ocean as the one bathroom), it turns once
and tightly, and the scale of it still amuses on a second read.

## How it works

`main.ts` writes the review to `/output/entry.txt` and then self-checks
the house gate before exiting: UTF-8 text, 1 to 159 characters, not
only whitespace, a single line. Any failure exits non-zero. The program
is deterministic by design — the same bytes on every run.

## Development notes (DEV scores, local rubric /25)

Scored locally against the judge brief (on-subject, laugh, specificity,
tightness, originality). v1 batch of 12 candidates: best was 23/25.
Four upgrade iterations followed with a different hypothesis each time
(tighter wording; prefix style and new endings; a fresh Airbnb-listing
angle). Final line scored 24/25. Iterations 3 and 4 brought no
improvement, so the build stopped there, per the maximise-then-submit
rule. See `BUILDER-REPORT.md` for the full iteration log.

## Run

```sh
node main.ts   # writes /output/entry.txt
```
