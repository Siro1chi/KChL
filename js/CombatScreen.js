// ============================================
// Kenshi Character List - Боевой экран
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initCombatScreen();
    updateCombatStats();
});

function initCombatScreen() {
    // Переключатель оружия
    document.querySelectorAll('.weapon-slot').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.weapon-slot').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Обновляем расчеты при смене оружия
            updateCombatStats();
        });
    });
}

function updateCombatStats() {
    // Обновляем названия оружия на переключателе
    document.getElementById('weaponSlot1').textContent = equippedItems.weapon1 ? equippedItems.weapon1.name : 'Оружие I';
    document.getElementById('weaponSlot2').textContent = equippedItems.weapon2 ? equippedItems.weapon2.name : 'Оружие II';
    
    // Определяем активное оружие
    const activeSlot = document.querySelector('.weapon-slot.active').id === 'weaponSlot1' ? 'weapon1' : 'weapon2';
    const activeWeapon = equippedItems[activeSlot];
    
    // Получаем базовые навыки
    const attackSkill = skills.combat.items.attack.level;
    const defenseSkill = skills.combat.items.defense.level;
    const agility = characteristics.agility.level;
    const athletics = skills.athletics.items.athletics.level;
    const overweight = getOverWeightPenalty();
    
    // 1. Попадание
    let hitChance = attackSkill;
    if (activeWeapon && activeWeapon.bonuses && activeWeapon.bonuses.attack) {
        hitChance += activeWeapon.bonuses.attack;
    }
    document.getElementById('stat-hit').textContent = hitChance;
    
    // 2. Урон дайс
    if (activeWeapon && activeWeapon.damage) {
        document.getElementById('stat-damage').textContent = `${activeWeapon.damage.dice}d${activeWeapon.damage.sides}`;
    } else {
        document.getElementById('stat-damage').textContent = '1d4';
    }
    
    // 3. Блокирование
    let blockChance = defenseSkill;
    if (activeWeapon && activeWeapon.bonuses && activeWeapon.bonuses.defense) {
        blockChance += activeWeapon.bonuses.defense;
    }
    document.getElementById('stat-block').textContent = blockChance;
    
    // 4. Бонус к урону
    let damageBonus = 0;
    if (activeWeapon && activeWeapon.baseDamageBonus) {
        damageBonus = activeWeapon.baseDamageBonus;
    }
    document.getElementById('stat-damagebonus').textContent = `+${damageBonus}`;
    
    // 5. Уворот
    const dodge = Math.floor(agility / 5) + Math.floor(athletics / 10) - Math.floor(overweight / 5);
    document.getElementById('stat-dodge').textContent = Math.max(0, dodge);
    
    // 6. Скорость
    const speed = Math.max(0, athletics - overweight);
    document.getElementById('stat-speed').textContent = `${speed} км/ч`;
    
    // Расчет и обновление защиты по частям тела
    updateArmorValues();
}

function updateArmorValues() {
    // Массив частей тела
    const bodyParts = ['head', 'chest', 'stomach', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg'];
    
    // Обнуляем все значения
    const armorValues = {};
    bodyParts.forEach(part => armorValues[part] = 0);
    
    // Суммируем защиту со всех одетых предметов
    for (const slot in equippedItems) {
        const item = equippedItems[slot];
        if (!item || !item.protection) continue;
        
        for (const part in item.protection) {
            const prot = item.protection[part];
            armorValues[part] += Math.round(prot.resistance * prot.coverage / 100);
        }
    }
    
    // Обновляем значения на странице
    bodyParts.forEach(part => {
        const element = document.getElementById(`armor-${part}`);
        if (element) {
            element.textContent = armorValues[part];
        }
    });
}

function addCombatStyles() {
    const style = document.createElement('style');
    style.textContent = `
    .combat-top-section {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 24px;
    }
    
    .character-info {
        display: flex;
        flex-direction: column;
        justify-content: center;
    }
    
    .character-name {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 4px;
    }
    
    .character-race, .character-subrace {
        font-size: 13px;
        color: #aaa;
    }
    
    .health-panel-compact {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }
    
    .health-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        min-width: 140px;
    }
    
    .health-label {
        font-size: 12px;
        color: #ccc;
        text-align: left;
    }
    
    .health-value {
        font-size: 14px;
        font-weight: bold;
        text-align: center;
        min-width: 40px;
    }
    
    .weapon-switcher {
        display: flex;
        gap: 8px;
        margin-bottom: 24px;
    }
    
    .weapon-slot {
        flex: 1;
        padding: 10px;
        border: 1px solid #444;
        background: #222;
        color: #fff;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .weapon-slot.active {
        border-color: #2e7d32;
        background: rgba(46, 125, 50, 0.2);
    }
    
    .stats-circles {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        margin-bottom: 24px;
        justify-items: center;
    }
    
    .stat-circle {
        text-align: center;
    }
    
    .stat-circle .circle-value {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        border: 2px solid #444;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        font-weight: bold;
        margin-bottom: 6px;
    }
    
    .stat-circle .circle-label {
        font-size: 12px;
        color: #aaa;
    }
    
    .armor-panel {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    
    .armor-row {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid #333;
    }
    
    .armor-label {
        color: #ccc;
    }
    
    .armor-value {
        font-weight: bold;
        min-width: 30px;
        text-align: right;
    }
    
    #screen-combat h1 {
        margin-bottom: 16px;
    }
    `;
    
    document.head.appendChild(style);
}

// Расчет эффективной брони
function calculateEffectiveArmor(resistance, coverage) {
    return Math.round(resistance * (coverage / 10));
}

console.log(`✅ Боевой экран загружен`);