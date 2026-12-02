// Whole-cube rotations, as facelet-string permutations + colour relabels.
// rotateA: U->F, F->D, D->B, B->U (new U/D axis = old F/B axis).
// rotateB: U->R, R->D, D->L, L->U (new U/D axis = old R/L axis).
// mapMoveBackX(m): a move number on the rotated cube -> the move number on the
// original cube that does the same turn (face mapped by the inverse face
// permutation, power preserved). Verified: rotated solved cube is solved,
// 4x rotation is identity, and mapped-back solutions solve the original.
const FACES = 'URFDLB';

function makeRotate(P, relabel) {
  return (s) => {
    const out = new Array(54);
    for (let i = 0; i < 54; i++) out[i] = relabel[s[P[i]]];
    return out.join('');
  };
}
function makeMapBack(faceMap) {
  return (m) => FACES.indexOf(faceMap[FACES[(m / 3) | 0]]) * 3 + (m % 3);
}

const PA = new Array(54);
for (let i = 0; i < 9; i++) PA[i] = 53 - i;
PA[9] = 11; PA[10] = 14; PA[11] = 17; PA[12] = 10; PA[13] = 13; PA[14] = 16; PA[15] = 9; PA[16] = 12; PA[17] = 15;
for (let i = 0; i < 9; i++) PA[18 + i] = i;
for (let i = 0; i < 9; i++) PA[27 + i] = 18 + i;
PA[36] = 42; PA[37] = 39; PA[38] = 36; PA[39] = 43; PA[40] = 40; PA[41] = 37; PA[42] = 44; PA[43] = 41; PA[44] = 38;
for (let i = 0; i < 9; i++) PA[45 + i] = 35 - i;
export const rotateA = makeRotate(PA, { U: 'F', R: 'R', F: 'D', D: 'B', L: 'L', B: 'U' });
export const mapMoveBackA = makeMapBack({ U: 'B', R: 'R', F: 'U', D: 'F', L: 'L', B: 'D' });

const PB = new Array(54);
PB[0] = 42; PB[1] = 39; PB[2] = 36; PB[3] = 43; PB[4] = 40; PB[5] = 37; PB[6] = 44; PB[7] = 41; PB[8] = 38;
PB[9] = 6; PB[10] = 3; PB[11] = 0; PB[12] = 7; PB[13] = 4; PB[14] = 1; PB[15] = 8; PB[16] = 5; PB[17] = 2;
PB[18] = 24; PB[19] = 21; PB[20] = 18; PB[21] = 25; PB[22] = 22; PB[23] = 19; PB[24] = 26; PB[25] = 23; PB[26] = 20;
PB[27] = 15; PB[28] = 12; PB[29] = 9; PB[30] = 16; PB[31] = 13; PB[32] = 10; PB[33] = 17; PB[34] = 14; PB[35] = 11;
PB[36] = 33; PB[37] = 30; PB[38] = 27; PB[39] = 34; PB[40] = 31; PB[41] = 28; PB[42] = 35; PB[43] = 32; PB[44] = 29;
PB[45] = 47; PB[46] = 50; PB[47] = 53; PB[48] = 46; PB[49] = 49; PB[50] = 52; PB[51] = 45; PB[52] = 48; PB[53] = 51;
export const rotateB = makeRotate(PB, { U: 'R', R: 'D', F: 'F', D: 'L', L: 'U', B: 'B' });
export const mapMoveBackB = makeMapBack({ U: 'L', R: 'U', F: 'F', D: 'R', L: 'D', B: 'B' });
