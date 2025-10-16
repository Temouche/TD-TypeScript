"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var point_1 = require("./point");
var troispoints_1 = require("./troispoints");
var I = new point_1.Point(3, 5);
var J = new point_1.Point(1, 2);
var K = new point_1.Point(4, 3);
var L = new point_1.Point(5, 1);
console.log(I.calculerDistance(J)); // ça fonctionne
console.log(I.calculerMilieu(J)); // ça fonctionne
var M = new troispoints_1.TroisPoints(I, K, L);
var N = new troispoints_1.TroisPoints(J, K, L);
console.log(M.TesterAlignement()); // true: ça fonctionne
console.log(N.TesterAlignement()); // false: ça fonctionne
var O = new point_1.Point(1, 4);
var P = new point_1.Point(3, 4);
var Q = new point_1.Point(2, 3);
var R = new troispoints_1.TroisPoints(O, P, Q);
console.log("".concat(N.afficher(), ":"), N.estIsocele()); // false: ça fonctionne
console.log("".concat(R.afficher(), ":"), R.estIsocele()); // true: ça fonctionne
