"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaptureCity = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Move_1 = require("@civ-clone/base-unit-action-move/Move");
class CaptureCity extends Move_1.default {
    constructor(from, to, unit, city, ruleRegistry = RuleRegistry_1.instance) {
        super(from, to, unit, ruleRegistry);
        this._city = city;
    }
    perform() {
        if (super.perform()) {
            this._city.capture(this.unit().player());
            return true;
        }
        return false;
    }
}
exports.CaptureCity = CaptureCity;
exports.default = CaptureCity;
//# sourceMappingURL=CaptureCity.js.map