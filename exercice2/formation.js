"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Formation = void 0;
var Formation = /** @class */ (function () {
    function Formation(_intitule, _nbrJours, _stagiaires) {
        this._intitule = _intitule;
        this._nbrJours = _nbrJours;
        this._stagiaires = _stagiaires;
    }
    Object.defineProperty(Formation.prototype, "intitule", {
        get: function () { return this._intitule; },
        set: function (value) { this._intitule = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Formation.prototype, "nbrJours", {
        get: function () { return this._nbrJours; },
        set: function (value) { this._nbrJours = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Formation.prototype, "stagiaires", {
        get: function () { return this._stagiaires; },
        set: function (value) { this._stagiaires = value; },
        enumerable: false,
        configurable: true
    });
    Formation.prototype.calculerMoyenneFormation = function () {
        var moy = 0;
        for (var _i = 0, _a = this._stagiaires; _i < _a.length; _i++) {
            var s = _a[_i];
            moy += s.calculerMoyenne();
        }
        moy /= this._stagiaires.length;
        return moy;
    };
    Formation.prototype.getIndexMax = function () {
        var meilleur = 0, moyMax = 0, moyParIndice = 0;
        for (var i = 0; i < this._stagiaires.length; i++) {
            moyParIndice = this._stagiaires[i].calculerMoyenne();
            if (moyMax < moyParIndice) {
                moyMax = moyParIndice;
                meilleur = i;
            }
        }
        return meilleur;
    };
    Formation.prototype.afficherNomMax = function () {
        return this._stagiaires[this.getIndexMax()].nom;
    };
    Formation.prototype.afficherMinMax = function () {
        return this._stagiaires[this.getIndexMax()].trouverMin();
    };
    Formation.prototype.trouverMoyenneParNom = function (nom) {
        for (var _i = 0, _a = this._stagiaires; _i < _a.length; _i++) {
            var s = _a[_i];
            if (s.nom == nom) {
                return s.calculerMoyenne();
            }
        }
        return 0;
    };
    return Formation;
}());
exports.Formation = Formation;
