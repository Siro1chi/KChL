// ============================================
// Kenshi Character List - Система получения опыта
// ============================================

// Распределение навыков по характеристикам
const characteristicSkillsMap = {
    strength: ['Атака', 'Защита', 'Рубячи', 'Тяжелое оружие', 'Дробящее', 'Атлетика', 'Плавание', 'Ковка доспехов', 'Ковка оружия', 'Работа', 'Фермерство'],
    endurance: ['Уворот', 'Боевые искусства', 'Полевой медик', 'Инженер', 'Готовка'],
    agility: ['Катаны', 'Сабли', 'Древковое', 'Скрытность', 'Взлом', 'Воровство', 'Убийство', 'Ковка арбалетов', 'Робототехника'],
    perception: ['Наука', 'Турели', 'Арбалеты', 'Точная стрельба']
};

let currentCharacteristic = null;
let repeatCount = 1;

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    initXpModal();
    initCharacteristicButtons();
    addProgressBarsToSkills();
});

// Создание модального окна получения опыта
function initXpModal() {
    const modalHtml = `
    <div id="xpGainModal" class="modal-overlay">
        <div class="modal-content">
            <h3>Получить опыт</h3>
            
            <div class="modal-form-group">
                <label>Навык:</label>
                <select id="xpSkillSelect">
                </select>
            </div>
            
            <div class="modal-form-group">
                <label>Количество повторений:</label>
                <div class="repeat-control">
                    <button id="repeatMinusBtn" class="repeat-btn">-</button>
                    <span id="repeatCountValue">1</span>
                    <button id="repeatPlusBtn" class="repeat-btn">+</button>
                </div>
            </div>
            
            <div class="modal-actions">
                <button id="xpCancelBtn" class="modal-btn modal-btn-cancel">Отмена</button>
                <button id="xpGainBtn" class="modal-btn modal-btn-add">Получить опыт</button>
            </div>
        </div>
    </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Обработчики
    document.getElementById('repeatMinusBtn').addEventListener('click', () => {
        if (repeatCount > 1) {
            repeatCount--;
            document.getElementById('repeatCountValue').textContent = repeatCount;
        }
    });
    
    document.getElementById('repeatPlusBtn').addEventListener('click', () => {
        repeatCount++;
        document.getElementById('repeatCountValue').textContent = repeatCount;
    });
    
    document.getElementById('xpCancelBtn').addEventListener('click', closeXpModal);
    document.getElementById('xpGainBtn').addEventListener('click', gainSkillExperience);
    
    document.getElementById('xpGainModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeXpModal();
    });
    
    // Добавляем стили
    addXpStyles();
}

// Инициализация кнопок характеристик
function initCharacteristicButtons() {
    const buttons = document.querySelectorAll('#actionBar-skills .action-btn');
    
    buttons[0].addEventListener('click', () => openXpModal('strength'));
    buttons[1].addEventListener('click', () => openXpModal('endurance'));
    buttons[2].addEventListener('click', () => openXpModal('agility'));
    buttons[3].addEventListener('click', () => openXpModal('perception'));
}

// Открыть модальное окно для выбранной характеристики
function openXpModal(characteristicKey) {
    currentCharacteristic = characteristicKey;
    repeatCount = 1;
    document.getElementById('repeatCountValue').textContent = '1';
    
    // Заполняем список навыков
    const skillSelect = document.getElementById('xpSkillSelect');
    skillSelect.innerHTML = '';
    
    characteristicSkillsMap[characteristicKey].forEach(skillName => {
        const option = document.createElement('option');
        option.value = skillName;
        option.textContent = skillName;
        skillSelect.appendChild(option);
    });
    
    document.getElementById('xpGainModal').classList.add('active');
}

// Закрыть модальное окно
function closeXpModal() {
    document.getElementById('xpGainModal').classList.remove('active');
}

// Начислить опыт выбранному навыку
function gainSkillExperience() {
    const skillName = document.getElementById('xpSkillSelect').value;
    
    // Ищем навык в системе
    let targetSkill = null;
    let targetCharacteristic = null;
    
    for (const charKey in characteristicSkillsMap) {
        if (characteristicSkillsMap[charKey].includes(skillName)) {
            targetCharacteristic = characteristics[charKey];
            break;
        }
    }
    
    for (const categoryKey in skills) {
        for (const skillKey in skills[categoryKey].items) {
            if (skills[categoryKey].items[skillKey].name === skillName) {
                targetSkill = skills[categoryKey].items[skillKey];
                break;
            }
        }
        if (targetSkill) break;
    }
    
    if (!targetSkill) return;
    
    // Начисляем опыт указанное количество раз
    for (let i = 0; i < repeatCount; i++) {
        const expGain = calculateSkillGain(targetSkill);
        addSkillExperience(targetSkill, expGain);
        
        // Характеристика получает половину опыта
        if (targetCharacteristic) {
            addSkillExperience(targetCharacteristic, Math.floor(expGain / 2));
        }
    }
    
    // Обновляем все значения на странице
    updateAllSkillValues();
    updateCombatStats();
    
    closeXpModal();
}

// Добавить прогресс бары под все навыки
function addProgressBarsToSkills() {
    document.querySelectorAll('.skill-item').forEach(item => {
        const progressBar = document.createElement('div');
        progressBar.className = 'skill-progress-bar';
        progressBar.innerHTML = '<div class="skill-progress-fill"></div>';
        item.appendChild(progressBar);
    });
    
    
}

// Стили для XP системы
function addXpStyles() {
    const style = document.createElement('style');
    style.textContent = `
    .repeat-control {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
    }
    
    .repeat-btn {
        width: 40px;
        height: 40px;
        border: none;
        border-radius: 50%;
        background: #333;
        color: #fff;
        font-size: 20px;
        cursor: pointer;
    }
    
    #repeatCountValue {
        min-width: 60px;
        text-align: center;
        font-size: 18px;
        font-weight: bold;
        color: #fff;
    }
    
    .skill-progress-bar {
        width: 100%;
        height: 3px;
        background: #333;
        margin-top: 4px;
        border-radius: 2px;
        overflow: hidden;
    }
    
    .skill-progress-fill {
        height: 100%;
        background: #2e7d32;
        width: 0%;
        transition: width 0.3s ease;
    }
    
    .skill-item {
        flex-direction: column;
        align-items: stretch !important;
        padding: 8px 12px !important;
    }
    
    .skill-item > span {
        display: flex;
        justify-content: space-between;
        width: 100%;
    }
    `;
    document.head.appendChild(style);
}

console.log(`✅ Система получения опыта загружена`);