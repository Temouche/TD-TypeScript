"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TroisPoints = void 0;
var TroisPoints = /** @class */ (function () {
    function TroisPoints(_premier, _deuxieme, _troisieme) {
        this._premier = _premier;
        this._deuxieme = _deuxieme;
        this._troisieme = _troisieme;
    }
    Object.defineProperty(TroisPoints.prototype, "premier", {
        get: function () { return this._premier; },
        set: function (value) { this.premier = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(TroisPoints.prototype, "deuxieme", {
        get: function () { return this._deuxieme; },
        set: function (value) { this.deuxieme = value; },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(TroisPoints.prototype, "troisieme", {
        get: function () { return this._troisieme; },
        set: function (value) { this.troisieme = value; },
        enumerable: false,
        configurable: true
    });
    TroisPoints.prototype.TesterAlignement = function () {
        var A = this._premier, B = this._deuxieme, C = this._troisieme;
        var AB = A.calculerDistance(B), BC = B.calculerDistance(C), AC = A.calculerDistance(C);
        return (AB == AC + BC) || (AC == AB + BC) || (BC == AC + AB);
    };
    TroisPoints.prototype.estIsocele = function () {
        var A = this._premier, B = this._deuxieme, C = this._troisieme;
        var AB = A.calculerDistance(B), BC = B.calculerDistance(C), AC = A.calculerDistance(C);
        return (AB == AC) || (AB == BC) || (BC == AC);
    };
    TroisPoints.prototype.afficher = function () {
        return "(".concat(this._premier.afficher(), ", ").concat(this._deuxieme.afficher(), ", ").concat(this._troisieme.afficher(), ")");
    };
    return TroisPoints;
}());
exports.TroisPoints = TroisPoints;
