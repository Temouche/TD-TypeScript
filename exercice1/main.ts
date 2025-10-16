import { Point } from "./point";
import { TroisPoints } from "./troispoints";

export class TestExo1 {
    static runTests(): void {
        console.log("Début des tests exercice 1 :");
        this.testClassPoint();
        this.testAlignement();
    }
    static testClassPoint(): void {
        console.log("TEST CLASSE POINT");

        // Test 1 : création et getters
        const pointA = new Point(1,2);
        const pointB = new Point(4,6);
        console.log("Point A", pointA.afficher());
        console.log("Point B", pointB.afficher());

        // Test 2 : setters
        pointA.abs = 3;
        pointB.ord = 5;
        console.log("Point A modifié:", pointA.afficher());

        // Test 3 : Distance entre points
        const distanceAB = pointA.calculerDistance(pointB);
        console.log("Distance A-B :", distanceAB);

        // Test 4 : Méthode statique
        const distanceStatique = Point.distance(1,2,4,6);
        console.log("Distance statique (1,2 to 4,6):", distanceStatique);

        // Test 5 : Calcul du milieu
        const milieu = pointA.calculerMilieu(pointB);
        console.log("Milieu A-B", milieu.afficher());
    }
    static testAlignement(): void {
        console.log("\n TEST ALIGNEMENT");

        // cas 1 Points alignés horizontalement
        const pointsAligneHoriz = new TroisPoints (
            new Point(0, 0),
            new Point(3, 0),
            new Point(6, 0)
        );
        console.log(pointsAligneHoriz.afficher());
        console.log("Alignés horizontalement", pointsAligneHoriz.TesterAlignement());

        // cas 2 points alignés verticalement
        const pointsAligneVert = new TroisPoints (
            new Point(0, 0),
            new Point(0, 4),
            new Point(0, 6)
        );
        console.log(pointsAligneVert.afficher());
        console.log("Alignés verticalement", pointsAligneVert.TesterAlignement());
    }
}

TestExo1.runTests();