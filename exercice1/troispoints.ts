import { Point } from "./point";

export class TroisPoints {
    constructor(private _premier: Point, private _deuxieme: Point, private _troisieme: Point) {}

    public get premier(): Point {return this._premier;}
    public get deuxieme(): Point {return this._deuxieme;}
    public get troisieme(): Point {return this._troisieme;}

    public set premier(value: Point) {this.premier = value;}
    public set deuxieme(value: Point) {this.deuxieme = value;}
    public set troisieme(value: Point) {this.troisieme = value;}

    TesterAlignement(): boolean {
        const A = this._premier, B = this._deuxieme, C = this._troisieme;
        const AB = A.calculerDistance(B), BC = B.calculerDistance(C), AC = A.calculerDistance(C);

        return (AB == AC + BC) || (AC == AB + BC) || (BC == AC + AB)
    }

    estIsocele(): boolean {
        const A = this._premier, B = this._deuxieme, C = this._troisieme;
        const AB = A.calculerDistance(B), BC = B.calculerDistance(C), AC = A.calculerDistance(C);

        return (AB == AC) || (AB == BC) || (BC == AC)
    }

    afficher(): string {
        return `(${this._premier.afficher()}, ${this._deuxieme.afficher()}, ${this._troisieme.afficher()})`;
    }
}