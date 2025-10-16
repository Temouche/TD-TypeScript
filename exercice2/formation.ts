import { Stagiaire } from "./stagiaire";

export class Formation {
    constructor(private _intitule: string, private _nbrJours: number, private _stagiaires: Stagiaire[]) {}

    public get intitule(): string {return this._intitule;}
    public get nbrJours(): number {return this._nbrJours;}
    public get stagiaires(): Stagiaire[] {return this._stagiaires;}

    public set intitule(value: string) {this._intitule = value;}
    public set nbrJours(value: number) {this._nbrJours = value;}
    public set stagiaires(value: Stagiaire[]) {this._stagiaires = value;}

    calculerMoyenneFormation(): number {
        let moy: number = 0;
        for (const s of this._stagiaires) {
            moy += s.calculerMoyenne();
        }
        moy /= this._stagiaires.length;
        return moy
    }

    getIndexMax(): number {
        let meilleur: number = 0, moyMax: number = 0, moyParIndice: number = 0;
        for (let i = 0; i < this._stagiaires.length; i++) {
            moyParIndice = this._stagiaires[i].calculerMoyenne()
            if (moyMax < moyParIndice) {
                moyMax = moyParIndice;
                meilleur = i;
            }
        }
        return meilleur;
    }

    afficherNomMax(): string {
        return this._stagiaires[this.getIndexMax()].nom;
    }

    afficherMinMax(): number {
        return this._stagiaires[this.getIndexMax()].trouverMin();
    }

    trouverMoyenneParNom(nom: string): number {
        for (const s of this._stagiaires) {
            if (s.nom == nom) {
                return s.calculerMoyenne();
            }
        }
        return 0;
    }
}