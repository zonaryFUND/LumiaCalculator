export default {
    Q: {
        // フォーカスアロー 基本攻撃ダメージ
        damage: {
            base: [20,30,40,50,60],
            attack: [120,125,130,135,140],
            basicAttackAmp: 100
        },
        // 命中時のスキルクールダウン減少（秒）
        cooldown_reduction: 1.5,
        cooldown: [6,5.5,5,4.5,4]
    },
    W: {
        // 波動ダメージ
        damage: {
            base: [50,75,100,125,150],
            attack: 45
        },
        // 残留エネルギー持続時間
        duration: 4,
        // 残留エネルギー付与対象にフォーカスアローでダメージを与えたときに追加で放つエネルギーの矢の本数
        additional_arrow_count: 6,
        // エネルギーの矢（1本あたり）の追加スキルダメージ
        additional_arrow_damage: {
            base: [16,20,24,28,32],
            attack: 18
        },
        cooldown: 10
    },
    E: {
        // 獲得するフローコントロールのスタック数
        stack: 1,
        // 残留エネルギー発動範囲（到着地点からの半径m）
        trigger_range: 7,
        cooldown: [18,17,16,15,14]
    },
    R: {
        // 1発目の矢の本数
        arrow_count: 2,
        // 1発目（1本あたり）のダメージ
        first_damage: {
            base: [50,67,84],
            attack: 35,
            targetHP: 5
        },
        // 2発目のダメージ
        second_damage: {
            base: [150,250,350],
            attack: 120,
            targetLostHP: 12
        },
        cooldown: [100,90,80]
    },
    T: {
        // 基本攻撃が強化されるまでに必要なスキルダメージの回数
        required_hits: 3,
        // 強化基本攻撃の追加スキルダメージ（致命打による増加前）
        // 「基本攻撃力」は基礎攻撃力＋レベルアップによる増加分のみで、装備・バフによる攻撃力を含まない
        damage: {
            baseAttack: 200
        },
        // 強化基本攻撃の追加スキルダメージの致命打による増加量: 致命打確率 × (critical_base% + 致命打ダメージ増加量)
        critical_base: 100,
        // 強化基本攻撃の治癒効果減少
        healing_reduction: {
            duration: 4,
            effect: 20
        },
        // スキルでダメージを与えたときの強化効果（1スタックあたり）
        buff: {
            duration: 5,
            attack_speed: [8,9,10],
            skill_damage: [1,1.5,2],
            max_stack: 4
        }
    }
}
