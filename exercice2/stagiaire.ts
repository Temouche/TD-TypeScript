export class Stagiaire {
    constructor(private _nom: string, private _notes: number[]) {}

    public get nom(): string {return this._nom;}
    public get notes(): number[] {return this._notes;}

    public set nom(value: string) {this._nom = value;}
    public set notes(value: number[]) {this._notes = value;}

    calculerMoyenne(): number {
        let moy: number = 0;
        for (const n of this._notes) {
            moy += n;
        }
        moy /= this._notes.length;
        return moy;
    }

    trouverMax(): number {
        if (this._notes.length == 0) {
            return 0;
        } else {
            let max: number = this._notes[0];
            for (const n of this._notes) {
                if (max < n) {
                    max = n;
                }
            }
            return max;
        }
    }

    trouverMin(): number {
        if (this.notes.length == 0) {
            return 0;
        } else {
            let min: number = this._notes[0];
            for (const n of this._notes) {
                if (min > n) {
                    min = n;
                }
            }
            return min;
        }
    }
}