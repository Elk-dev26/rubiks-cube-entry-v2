// rubiks-cube-solver-01 entry v2: Kociemba two-phase (cubejs 1.3.2, MIT — cube.mjs /
// twophase.mjs, see LICENSE and NOTICE), driven over THREE phase-1 axes with the
// best solution kept.
//
// The two-phase search depends on which faces are U/D, and the improved solution
// varies by up to 5 moves between axes on the same cube (practice diagnostic:
// i004 UD=20 FB=15, i003 UD=19 RL=16). So for each cube we run a first solution
// (<=22) and an improvement search on ALL THREE axes (U/D as-is, F/B via rotateA,
// R/L via rotateB) and keep the shortest solution found on any axis. The per-axis
// improvement budget is 7M nodes (21M/cube total, same order as v1's 20M), so the
// wall stays well inside the 60 s limit. All budgets are counted in search nodes
// (never the clock), so two executions write the same bytes. Rotations are exact
// facelet permutations (rotate.mjs); mapped-back solutions solve the original.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';
import { rotateA, rotateB, mapMoveBackA, mapMoveBackB } from './rotate.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Improvement node budget per axis per cube. Three axes x 7M = 21M/cube.
const NODES_PER_AXIS = 7_000_000;

initTables();
for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const axes = [
    { cube, mapBack: (m) => m },
    { cube: Cube.fromFacelets(rotateA(facelets)), mapBack: mapMoveBackA },
    { cube: Cube.fromFacelets(rotateB(facelets)), mapBack: mapMoveBackB },
  ];
  let best = null;
  for (const ax of axes) {
    if (ax.cube === null) throw new Error(`${id}: rotated cube is not a cube`);
    const f = solve(ax.cube, { maxLength: 22, first: true });
    if (f.moves !== null) {
      const orig = f.moves.map(ax.mapBack);
      if (best === null || orig.length < best.length) best = orig;
      const better = solve(ax.cube, { maxLength: f.moves.length - 1, nodes: NODES_PER_AXIS });
      if (better.moves !== null) {
        const orig2 = better.moves.map(ax.mapBack);
        if (orig2.length < best.length) best = orig2;
      }
    }
  }
  const moves = best ?? [];
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
