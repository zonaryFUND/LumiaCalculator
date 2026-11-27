import Constants from "./constants";
import { SkillTooltipProps } from "@app/ingame-params/skill-tooltip-props";
import { RatioPercent } from "@app/ingame-params/valueratio-to-string";

export const code = 1092500;

export const info: SkillTooltipProps = {
    skillKey: "R",
    cooldown: Constants.R.cooldown,
    values: ({ showEquation }) => ({
        0: showEquation ? Constants.R.first_damage.base : { base: Constants.R.first_damage.base, attack: Constants.R.first_damage.attack },
        1: showEquation ? Constants.R.second_damage.base : { base: Constants.R.second_damage.base, attack: Constants.R.second_damage.attack },
        3: RatioPercent(Constants.R.first_damage.attack),
        4: RatioPercent(Constants.R.second_damage.attack),
        5: RatioPercent(Constants.R.first_damage.targetHP),
        6: RatioPercent(Constants.R.second_damage.targetLostHP),
        7: Constants.R.arrow_count
    }),
    expansion: () => ({
        enumeratedValues: [
            { labelIntlID: "ToolTipType/FirstDamage", values: Constants.R.first_damage.base },
            { labelIntlID: "ToolTipType/SecondDamage", values: Constants.R.second_damage.base },
            { labelIntlID: "ToolTipType/CoolTime", values: Constants.R.cooldown }
        ]
    })
}
