"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestExo1 = void 0;
var point_1 = require("./point");
var troispoints_1 = require("./troispoints");
var TestExo1 = /** @class */ (function () {
    function TestExo1() {
    }
    TestExo1.runTests = function () {
        console.log("Début des tests exercice 1 :");
        this.testClassPoint();
        this.testAlignement();
    };
    TestExo1.testClassPoint = function () {
        console.log("Test classe Point");
        // Test 1 : création et getters
        var pointA = new point_1.Point(1, 2);
        var pointB = new point_1.Point(4, 6);
        console.log("Point A", pointA.afficher());
        console.log("Point B", pointB.afficher());
        // Test 2 : setters
        pointA.abs = 3;
        pointB.ord = 5;
        console.log("Point A modifié:", pointA.afficher());
        // Test 3 : Distance entre points
        var distanceAB = pointA.calculerDistance(pointB);
        console.log("Distance A-B :", distanceAB);
        // Test 4 : Méthode statique
        var distanceStatique = point_1.Point.distance(1, 2, 4, 6);
        console.log("Distance statique (1,2 to 4,6):", distanceStatique);
        // Test 5 : Calcul du milieu
        var milieu = pointA.calculerMilieu(pointB);
        console.log("Milieu A-B", milieu.afficher());
    };
    TestExo1.testAlignement = function () {
        console.log("\n TEST ALIGNEMENT");
        // cas 1 Points alignés horizontalement
        var pointsAligneHoriz = new troispoints_1.TroisPoints(new point_1.Point(0, 0), new point_1.Point(3, 0), new point_1.Point(6, 0));
        console.log(pointsAligneHoriz.afficher());
        console.log("Alignés horizontalement", pointsAligneHoriz.TesterAlignement());
        // cas 2 points alignés verticalement
        var pointsAligneVert = new troispoints_1.TroisPoints(new point_1.Point(0, 0), new point_1.Point(0, 4), new point_1.Point(0, 6));
        console.log(pointsAligneVert.afficher());
        console.log("Alignés verticalement", pointsAligneVert.TesterAlignement());
    };
    return TestExo1;
}());
exports.TestExo1 = TestExo1;
TestExo1.runTests();
