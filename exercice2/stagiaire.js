"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stagiaire = void 0;
var Stagiaire = /** @class */ (function () {
    function Stagiaire(_nom, _notes) {
        this._nom = _nom;
        this._notes = _notes;
    }
    Object.defineProperty(Stagiaire.prototype, "nom", {
        get: function () { return this._nom; },
        set: function (value) { this._nom = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Stagiaire.prototype, "notes", {
        get: function () { return this._notes; },
        set: function (value) { this._notes = value; },
        enumerable: false,
        configurable: true
    });
    Stagiaire.prototype.calculerMoyenne = function () {
        var moy = 0;
        for (var _i = 0, _a = this._notes; _i < _a.length; _i++) {
            var n = _a[_i];
            moy += n;
        }
        moy /= this._notes.length;
        return moy;
    };
    Stagiaire.prototype.trouverMax = function () {
        if (this._notes.length == 0) {
            return 0;
        }
        else {
            var max = this._notes[0];
            for (var _i = 0, _a = this._notes; _i < _a.length; _i++) {
                var n = _a[_i];
                if (max < n) {
                    max = n;
                }
            }
            return max;
        }
    };
    Stagiaire.prototype.trouverMin = function () {
        if (this.notes.length == 0) {
            return 0;
        }
        else {
            var min = this._notes[0];
            for (var _i = 0, _a = this._notes; _i < _a.length; _i++) {
                var n = _a[_i];
                if (min > n) {
                    min = n;
                }
            }
            return min;
        }
    };
    return Stagiaire;
}());
exports.Stagiaire = Stagiaire;
