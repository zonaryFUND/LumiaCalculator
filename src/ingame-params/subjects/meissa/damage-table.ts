import { DamageTableGenerator } from "../type";
import Constants from "./constants";
import { MeissaTStrategy } from "./t";
import { TBuffIntlID } from "./buff-debuff";

const table: DamageTableGenerator = props => ({
    // メイサの基本攻撃は致命打が発生しない（代わりに強化基本攻撃の追加スキルダメージが致命打確率に比例して増加する）
    basicAttack: [
        "disable-critical",
        { label: props.intl.formatMessage({ id: "subject.meissa.t-enhanced" }), origin: "T", value: MeissaTStrategy }
    ],
    skill: [
        [{ label: "Q", origin: "Q", value: Constants.Q.damage, type: { type: "basic", critical: "none" } }],
        [
            { label: "W", origin: "W", value: Constants.W.damage },
            // エネルギーの矢にはフローコントロール(T)の「スキルで与えるダメージ増加」が適用されない
            { label: props.intl.formatMessage({ id: "subject.meissa.w-arrow" }), origin: "W", value: Constants.W.additional_arrow_damage, excludedDamageIncrease: [TBuffIntlID] },
            { label: props.intl.formatMessage({ id: "subject.meissa.w-arrow-max-hit" }, { value: Constants.W.additional_arrow_count }), origin: "W", value: Constants.W.additional_arrow_damage, multiplier: Constants.W.additional_arrow_count * 100, excludedDamageIncrease: [TBuffIntlID] }
        ],
        [
            { label: props.intl.formatMessage({ id: "subject.meissa.r-first" }), origin: "R", value: Constants.R.first_damage },
            { label: props.intl.formatMessage({ id: "subject.meissa.r-second" }), origin: "R", value: Constants.R.second_damage }
        ]
    ]
})

export default table;
