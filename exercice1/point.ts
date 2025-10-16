export class Point {
    constructor(private _abs: number, private _ord: number) {}

    public get abs(): number {return this._abs;}
    public get ord(): number {return this._ord;}

    public set abs(value: number) {this._abs = value;}
    public set ord(value: number) {this._ord = value;}

    calculerDistance(p: Point): number {
        return Math.sqrt(Math.pow(this._abs-p._abs,2) + Math.pow(this._ord-p._ord,2));
    }
    static distance(x1: number, y1: number, x2: number, y2: number) {
        return Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2));
    }
    calculerMilieu(p: Point): Point {
        const x: number = (this._abs + p._abs)/2;
        const y: number = (this._ord + p._ord)/2;
        const m = new Point(x, y);
        return m;
    }
    afficher(): string {
        return `(${this._abs}, ${this._ord})`;
    }
}