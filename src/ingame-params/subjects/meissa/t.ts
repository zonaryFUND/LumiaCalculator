import Constants from "./constants";
import { SkillTooltipProps } from "@app/ingame-params/skill-tooltip-props";
import { RatioPercent } from "@app/ingame-params/valueratio-to-string";
import { Status } from "core/subject-dynamic/status/type";
import Decimal from "decimal.js";
import { UniqueValueStrategy } from "../unique-value-strategy";
import { baseSumOf } from "core/subject-dynamic/status/combine-components";

export const code = 1092100;

/**
 * 強化基本攻撃の追加スキルダメージが致命打によって増加する量（％）
 *
 * 致命打確率 × (100% + 致命打ダメージ増加量)
 */
function meissaCriticalIncrease(status: Status): Decimal {
    return status.criticalStrikeChance.calculatedValue
        .mul(new Decimal(Constants.T.critical_base).add(status.criticalStrikeDamage.calculatedValue))
        .div(100);
}

/**
 * 強化基本攻撃の追加スキルダメージ
 *
 * 基本攻撃力の200% × (100% + 致命打による増加量)
 */
export const MeissaTStrategy: UniqueValueStrategy = ({ status }) => {
    const ratio = Constants.T.damage.baseAttack;
    const increase = meissaCriticalIncrease(status);
    const baseAttack = baseSumOf(status.attackPower);
    const base = baseAttack.percent(ratio);
    const value = base.addPercent(increase);

    return {
        value: {
            type: "standard",
            value
        },
        equationExpression: [
            {
                labelIntlID: "app.standard-value",
                expression: [
                    { ratioKey: "baseAttack" },
                    `${baseAttack.toString()} x ${ratio}% = ${base.toString()}`
                ]
            },
            {
                labelIntlID: "subject.meissa.t-critical-increase",
                expression: [
                    { ratioKey: "criticalChance" },
                    `${status.criticalStrikeChance.calculatedValue.toString()}% x (${Constants.T.critical_base}% + `,
                    { ratioKey: "criticalDamage" },
                    `${status.criticalStrikeDamage.calculatedValue.toString()}%) = ${increase.toString()}%`
                ]
            }
        ]
    }
}

export const info: SkillTooltipProps = {
    skillKey: "T",
    values: ({ status }) => ({
        0: Constants.T.required_hits,
        2: Constants.T.damage,
        3: RatioPercent(Constants.T.damage.baseAttack),
        4: RatioPercent(Constants.T.critical_base),
        5: Constants.T.buff.duration,
        6: RatioPercent(Constants.T.buff.attack_speed),
        7: Constants.T.buff.max_stack,
        9: RatioPercent(Constants.T.buff.skill_damage),
        10: Constants.T.healing_reduction.duration,
        11: RatioPercent(Constants.T.healing_reduction.effect),
        12: RatioPercent(meissaCriticalIncrease(status).floor().toNumber())
    }),
    expansion: () => ({
        enumeratedValues: [
            { labelIntlID: "ToolTipType/AttackSpeedUpRatio", values: Constants.T.buff.attack_speed, percent: true },
            { labelIntlID: "ToolTipType/IncreaseDamageRatio", values: Constants.T.buff.skill_damage, percent: true }
        ]
    })
}
