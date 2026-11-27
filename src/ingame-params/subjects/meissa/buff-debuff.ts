import Constants from "./constants";
import { SubjectSelfBuffDebuff } from "../type";
import { BuffDebuffDefinition } from "@app/ingame-params/buff-debuff/type";

/**
 * フローコントロール(T) 強化効果の翻訳テキストID
 *
 * エネルギートレース(W)のエネルギーの矢はこの効果の「スキルで与えるダメージ増加」を受けないため、
 * `damage-table.ts`の`excludedDamageIncrease`からも参照する
 */
export const TBuffIntlID = "CharacterState/Group/Name/1092120";

export const selfBuffDebuff: SubjectSelfBuffDebuff = (config) => ({
    // フローコントロール(T) スキルでダメージを与えたときの攻撃速度・スキルで与えるダメージ増加
    // （「執行人・予熱-増幅」と同じ発生源基準の効果のため、increaseSkillDamageRatioに入れる）
    "subject.meissa.t-buff": {
        origin: "skill",
        nameIntlID: "subject.meissa.t-buff",
        maxStack: Constants.T.buff.max_stack,
        buff: stack => ({
            attackSpeed: [{
                origin: "temporary-status",
                calculationType: "mul",
                intlID: TBuffIntlID,
                value: {
                    type: "constant",
                    value: Constants.T.buff.attack_speed[config.skillLevels.T] * stack
                }
            }],
            increaseSkillDamageRatio: [{
                origin: "temporary-status",
                calculationType: "sum",
                intlID: TBuffIntlID,
                value: {
                    type: "constant",
                    value: Constants.T.buff.skill_damage[config.skillLevels.T] * stack
                }
            }]
        })
    }
});

export const givenBuffDebuff: Record<string, BuffDebuffDefinition> = {
    // フローコントロール(T) 強化基本攻撃の治癒効果減少
    "subject.meissa.t-healing-reduction": {
        origin: "skill",
        nameIntlID: "subject.meissa.t-healing-reduction",
        maxStack: 1,
        buff: stack => ({
            hpHealedDecreaseRatio: [{
                origin: "temporary-status",
                calculationType: "sum",
                intlID: "CharacterState/Group/Name/1092110",
                value: {
                    type: "constant",
                    value: Constants.T.healing_reduction.effect * stack
                }
            }]
        })
    }
};
