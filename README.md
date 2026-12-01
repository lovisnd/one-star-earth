# One-Star Reviews of Planet Earth

Entry for the make.fun competition
`u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b`:
write the funniest one-line, one-star review of planet Earth.

## What it does

`main.ts` writes a single fixed review line to `entry.txt` in the
output directory (`MAKEFUN_OUTPUT_DIR`, defaulting to `/output` when
run under the grader). The program is deterministic: every run
produces the same line, and it refuses to write anything outside the
gate's 1–159 character window.

## The review

> One star. 4.5 billion years old and still no customer service: the
> sky leaks, gravity drops everything, and the Wi-Fi dies in the
> woods.

136 characters, one line, no trailing newline. It is written to read
as a review, not a stray joke: a star rating, a concrete complaint
about the planet itself (rain, gravity, dead signal in the woods),
and a fresh angle — a 4.5-billion-year-old planet with no customer
service desk.

## Run it

```sh
node main.ts
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

To check the output locally without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-star-out node main.ts
wc -m /tmp/one-star-out/entry.txt   # expect 136
```
