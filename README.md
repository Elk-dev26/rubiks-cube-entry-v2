# Rubik's Cube solver — make.fun

[![Bounty](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

A Kociemba two-phase Rubik's Cube solver in Node.js with no dependencies, no network and no model calls. The two-phase search depends on which faces are U/D, and the improved solution varies by up to 5 moves between axes on the same cube, so the driver tries all three phase-1 axes (U/D, F/B, R/L — exact whole-cube rotations in rotate.mjs) and keeps the shortest solution found on any axis. It averages 18.70 moves on the practice set for a score of 706,888 (mean 712,780 over 100 random cubes), beating the house baseline two-phase 1.0.0 at 564,967.

Run it locally: `MAKEFUN_INPUT_DIR=<kit>/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts`

[Build the best Rubik's Cube solver, 29 November 2026](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

Optional: earn referral rewards, a second way to make money — [join with my referral link](https://make.fun/r/q122nwyv)
