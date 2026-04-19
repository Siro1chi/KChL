// ============================================
// Kenshi Character List - Система характеристик и навыков
// ============================================

// ========== ГЛОБАЛЬНЫЕ КОНСТАНТЫ СИСТЕМЫ ==========
const BASE_SKILL_LEVEL = 15;          // Стартовый уровень всех навыков
const BASE_REQUIRED_EXP = 30;         // Опыт необходимый для 6-го уровня
const EXP_LEVEL_MULTIPLIER = 1.25;     // Множитель опыта за каждый уровень

// ========== СИСТЕМА ХАРАКТЕРИСТИК ==========
const characteristics = {
    strength: { name: "Сила", level: 20, currentExp: 0, requiredExp: getExpForLevel(20) },
    endurance: { name: "Крепость", level: 20, currentExp: 0, requiredExp: getExpForLevel(20) },
    agility: { name: "Ловкость", level: 20, currentExp: 0, requiredExp: getExpForLevel(20) },
    perception: { name: "Восприятие", level: 20, currentExp: 0, requiredExp: getExpForLevel(20) }
};

// ========== СИСТЕМА НАВЫКОВ ==========
const skills = {
    weapons: {
        name: "Оружие",
        items: {
            katanas:        { name: "Катаны", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            sabers:         { name: "Сабли", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            heavyBlades:    { name: "Рубачи", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            heavyWeapons:   { name: "Тяжелое оружие", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            blunt:          { name: "Дробящее", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            polearms:       { name: "Древковое", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    },
    combat: {
        name: "Бой",
        items: {
            attack:         { name: "Атака", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            defense:        { name: "Защита", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            dodge:          { name: "Уворот", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            martialArts:    { name: "Боевые искусства", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    },
    ranged: {
        name: "Дальний",
        items: {
            turrets:        { name: "Турели", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            crossbows:      { name: "Арбалеты", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            precisionShoot: { name: "Точная стрельба", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    },
    thievery: {
        name: "Воровство",
        items: {
            stealth:        { name: "Скрытность", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            lockpicking:    { name: "Взлом", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            theft:          { name: "Воровство", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            assassination:  { name: "Убийство", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    },
    athletics: {
        name: "Атлетика",
        items: {
            athletics:      { name: "Атлетика", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            swimming:       { name: "Плавание", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    },
    science: {
        name: "Науки",
        items: {
            fieldMedic:     { name: "Полевой медик", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            engineer:       { name: "Инженер", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            robotics:       { name: "Роботехника", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            science:        { name: "Наука", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    },
    crafting: {
        name: "Ремесло",
        items: {
            weaponSmithing: { name: "Ковка оружия", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            armorSmithing:  { name: "Ковка доспехов", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            crossbowSmithing:{ name: "Ковка арбалетов", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            labour:         { name: "Работа", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            farming:        { name: "Фермерство", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 },
            cooking:        { name: "Готовка", level: BASE_SKILL_LEVEL, currentExp: 0, requiredExp: getExpForLevel(BASE_SKILL_LEVEL), equipmentBonus: 0 }
        }
    }
};

// ========== МАТЕМАТИЧЕСКИЕ ФУНКЦИИ СИСТЕМЫ ==========

/**
 * Рассчитывает необходимый опыт для указанного уровня
 * Формула: Каждый уровень растет в x1.5 раз, округление до десятых
 */
function getExpForLevel(level) {
    let exp = BASE_REQUIRED_EXP;
    for (let i = 6; i < level; i++) {
        exp = exp * EXP_LEVEL_MULTIPLIER;
    }
    return Math.round(exp / 10) * 10;
}

/**
 * Рассчитывает получаемый опыт за действие
 * Формула: 10 * (сумма модификаторов экипировки) + (RND(100 / уровень))
 */
function calculateSkillGain(skillObject) {
    const equipmentPart = 10 * skillObject.equipmentBonus;
    const randomPart = Math.round((100 / skillObject.level));
    return Math.floor(equipmentPart + randomPart);
}

/**
 * Добавляет опыт навыку, автоматически повышает уровень при достижении порога
 */
function addSkillExperience(skillObject, expAmount) {
    skillObject.currentExp += expAmount;
    
    // Проверяем на повышение уровня
    while (skillObject.currentExp >= skillObject.requiredExp) {
        skillObject.currentExp -= skillObject.requiredExp;
        skillObject.level++;
        skillObject.requiredExp = getExpForLevel(skillObject.level);
    }
    
    return skillObject;
}

// ========== СВЯЗЫВАНИЕ С ИНТЕРФЕЙСОМ ==========

/**
 * Обновляет все значения характеристик и навыков на странице
 * Вызывай эту функцию ПОСЛЕ любого изменения значений в моделях данных
 */
function updateAllSkillValues() {
    // Обновляем основные характеристики
    document.querySelectorAll('.quality-item').forEach(item => {
        const nameElement = item.querySelector('.quality-name');
        const valueElement = item.querySelector('.quality-value');
        
        if (!nameElement || !valueElement) return;
        
        const charName = nameElement.textContent.trim();
        
        for (const key in characteristics) {
            if (characteristics[key].name === charName) {
                valueElement.textContent = characteristics[key].value;
                break;
            }
        }
    });

    // Обновляем все навыки
    document.querySelectorAll('.skill-item').forEach(item => {
        const nameElement = item.querySelector('.skill-name');
        const valueElement = item.querySelector('.skill-value');
        
        if (!nameElement || !valueElement) return;
        
        const skillName = nameElement.textContent.trim();
        
        // Ищем навык во всех категориях
        for (const categoryKey in skills) {
            const category = skills[categoryKey];
            
            for (const skillKey in category.items) {
                const skill = category.items[skillKey];
                if (skill.name === skillName) {
                    valueElement.textContent = skill.level;
                    
                    // Обновляем прогресс бар если он существует
                    const progressFill = item.querySelector('.skill-progress-fill');
                    if (progressFill) {
                        const percent = (skill.currentExp / skill.requiredExp) * 100;
                        progressFill.style.width = `${percent}%`;
                    }
                    break;
                }
            }
        }
    });

    console.log(`🔄 Все значения навыков обновлены на странице`);
}

// Автоматическое обновление при полной загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Небольшая задержка чтобы гарантировать что весь DOM загружен
    setTimeout(updateAllSkillValues, 100);
});

console.log(`✅ Система характеристик загружена. Всего навыков: 32`);
