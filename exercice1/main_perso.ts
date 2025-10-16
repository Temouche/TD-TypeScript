import { Point } from "./point";
import { TroisPoints } from "./troispoints";

const I = new Point(3, 5);
const J = new Point(1, 2);
const K = new Point(4, 3);
const L = new Point(5, 1);

console.log(I.calculerDistance(J)); // ça fonctionne
console.log(I.calculerMilieu(J)); // ça fonctionne

const M = new TroisPoints(I, K, L);
const N = new TroisPoints(J, K, L);

console.log(M.TesterAlignement()); // true: ça fonctionne
console.log(N.TesterAlignement()); // false: ça fonctionne

const O = new Point(1, 4);
const P = new Point(3, 4);
const Q = new Point(2, 3);
const R = new TroisPoints(O, P, Q);

console.log(`${N.afficher()}:`, N.estIsocele()); // false: ça fonctionne
console.log(`${R.afficher()}:`, R.estIsocele()); // true: ça fonctionne