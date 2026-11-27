import { describe, expect, test } from "vitest";
import Decimal from "decimal.js";
import { calculateValue } from "core/value-ratio";
import { SubjectConfigDefault } from "core/subject-dynamic/config";
import { baseSumOf, calculateStatusValue } from "core/subject-dynamic/status/combine-components";
import { stubStatus } from "./helpers/status-stub";

// 「基本攻撃力」（ValueRatioのbaseAttack、メイサT）は、攻撃力のうち実験体自身の基礎値・レベル比例値
// （origin: "subject-status"の単純加算要素）のみを参照し、装備・バフによる上昇分（additionalAttackが参照する
// 追加分）を含まないことを実機で確認済み
describe("baseAttack", () => {
    const attackPower = calculateStatusValue({
        digit: 0,
        components: [
            { origin: "subject-status", calculationType: "sum", value: { type: "constant", value: 100 } },
            { origin: "equipment", calculationType: "sum", value: { type: "constant", value: 50 } },
            { origin: "temporary-status", calculationType: "mul", value: { type: "constant", value: 20 } }
        ]
    });

    test("基礎合計は装備による加算・バフによる割合増加を含まない", () => {
        expect(attackPower.calculatedValue.toNumber()).toBe(180);
        expect(baseSumOf(attackPower).toNumber()).toBe(100);
        expect(baseSumOf(attackPower).add(attackPower.additionalValue).toNumber()).toBe(180);
    });

    test("calculateValueは基礎合計に比例係数を掛ける", () => {
        const status = stubStatus({ attackPower });
        expect(calculateValue({ baseAttack: 200 }, status, SubjectConfigDefault, "other").static).toEqual(new Decimal(200));
        expect(calculateValue({ attack: 200 }, status, SubjectConfigDefault, "other").static).toEqual(new Decimal(360));
    });
});
