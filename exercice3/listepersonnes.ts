import { Personne } from "./personne";
import { Adresse } from "./adresse";

export class ListePersonnes {
    constructor(private _personnes: Personne[]) {}

    public get personnes(): Personne[] {return this.personnes;}

    public set personnes(value: Personne[]) {this._personnes = value;}

    findByNom(s: string) {
        for (const p of this._personnes) {
            if (p.nom == s) {
                return p;
            }
        }
        return null;
    }

    findByCodePostal(cp: string): boolean {
        for (const p of this._personnes) {
            for (const a of p.adresses) {
                if (a.codePostal = cp) {
                    return true
                }
            }
        }
        return false;
    }

    countPersonneVille(ville: string): number {
        let count: number = 0;
        let cond: boolean = false;
        for (const p of this._personnes) {
            for (const a of p.adresses) {
                if (a.ville = ville) {
                    cond = true;
                }
            }
            if (cond) {
                count++;
                cond = false
            }
        }
        return count;
    }

    editPersonneNom(oldNom: string, newNom: string) {
        for (const p of this._personnes) {
            if (p.nom == oldNom) {
                p.nom = newNom;
            }
        }
    }

    editPersonneVille(nom: string, newVille: string) {
        for (const p of this._personnes) {
            if (p.nom == nom) {
                for (const a of p.adresses) {
                    a.ville = newVille;
                }
            }
        }
    }
}