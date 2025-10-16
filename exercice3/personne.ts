import { Adresse } from "./adresse";

export class Personne {
    constructor(private _nom: string, private _sexe: string, private _adresses: Adresse[]) {}

    public get nom(): string {return this._nom;}
    public get sexe(): string {return this._sexe;}
    public get adresses(): Adresse[] {return this._adresses;}

    public set nom(value: string) {this._nom = value;}
    public set sexe(value: string) {this._sexe = value;}
    public set adresses(value: Adresse[]) {this._adresses = value;}
}