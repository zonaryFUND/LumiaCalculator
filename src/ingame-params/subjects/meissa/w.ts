import Constants from "./constants";
import { SkillTooltipProps, TooltipValues } from "@app/ingame-params/skill-tooltip-props";
import { RatioPercent } from "@app/ingame-params/valueratio-to-string";

export const code = 1092300;

export const info: SkillTooltipProps = {
    skillKey: "W",
    cooldown: Constants.W.cooldown,
    values: ({ showEquation }): TooltipValues => showEquation ? {
        0: Constants.W.damage.base,
        1: Constants.W.duration,
        2: RatioPercent(Constants.W.damage.attack),
        3: Constants.W.additional_arrow_count,
        4: Constants.W.additional_arrow_damage.base,
        5: RatioPercent(Constants.W.additional_arrow_damage.attack)
    } : {
        0: Constants.W.damage,
        1: Constants.W.duration,
        2: Constants.W.additional_arrow_count,
        3: Constants.W.additional_arrow_damage
    },
    expansion: () => ({
        enumeratedValues: [
            { labelIntlID: "ToolTipType/Damage", values: Constants.W.damage.base },
            { labelIntlID: "ToolTipType/AdditionalDamage", values: Constants.W.additional_arrow_damage.base }
        ]
    })
}
