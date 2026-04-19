// Kenshi Character List - Инвентарь логика
let allItems = [];
let inventoryItems = [];

// Система экипировки
const equippedItems = {
    head: null,
    torso: null,
    legs: null,
    feet: null,
    weapon1: null,
    weapon2: null
};

// Карта слотов из данных предметов в нашу систему
const slotMap = {
    'head': 'head',
    'body': 'torso',
    'torso': 'torso',
    'legs': 'legs',
    'feet': 'feet'
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', async () => {
    await loadItemsData();
    initInventoryModal();
    initRemoveItemModal();
    initAddItemButton();
    initRemoveItemButton();
    initEquipButton();
    updateEquipmentScreen();
});

// Загрузка данных предметов из JSON файлов
async function loadItemsData() {
    try {
        // Загружаем броню
        const armorResponse = await fetch('./data/armor.json');
        const armorData = await armorResponse.json();
        
        // Загружаем оружие
        const weaponsResponse = await fetch('./data/weapons.json');
        const weaponsData = await weaponsResponse.json();
        
        // Обрабатываем и объединяем все предметы
        armorData.forEach(item => {
            item.category = 'Броня';
            allItems.push(item);
        });
        
        weaponsData.forEach(item => {
            item.category = 'Оружие';
            allItems.push(item);
        });
        
        // Сортируем все предметы по алфавиту
        allItems.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        
        console.log(`Загружено предметов: ${allItems.length}`);
    } catch (error) {
        console.error('Ошибка загрузки данных предметов:', error);
    }
}

// Инициализация модального окна добавления предмета
function initInventoryModal() {
    // Создаем модальное окно
    const modalHtml = `
    <div id="addItemModal" class="modal-overlay">
        <div class="modal-content">
            <h3>Добавить предмет</h3>
            
            <div class="modal-form-group">
                <label>Категория:</label>
                <select id="itemCategorySelect">
                    <option value="all">Все категории</option>
                    <option value="Оружие">Оружие</option>
                    <option value="Броня">Броня</option>
                    <option value="Предмет">Предмет</option>
                    <option value="Расходник">Расходник</option>
                    <option value="Ресурс">Ресурс</option>
                </select>
            </div>
            
            <div class="modal-form-group">
                <label>Предмет:</label>
                <select id="itemSelect">
                    <option value="">Выберите категорию</option>
                </select>
            </div>
            
            <div class="modal-form-group">
                <label>Действие:</label>
                <select id="addActionSelect">
                    <option value="pickup">Подобрать</option>
                    <option value="buy">Купить</option>
                </select>
            </div>
            
            <div class="modal-form-group">
                <label>Качество предмета:</label>
                <select id="itemQualitySelect">
                    <option value="-2">Ржавый хлам (-2)</option>
                    <option value="-1">Ржавеющий (-1)</option>
                    <option value="0" selected>Средне-качественный лом (0)</option>
                    <option value="1">Очень старый (+1)</option>
                    <option value="2">Правленый (+2)</option>
                    <option value="3">Катун No.1 (+3)</option>
                    <option value="4">Катун No.2 (+4)</option>
                    <option value="5">Катун No.3 (+5)</option>
                    <option value="6">Mk I (+6)</option>
                    <option value="7">Mk II (+7)</option>
                    <option value="8">Mk III (+8)</option>
                    <option value="10">Мейто 1 (+10)</option>
                    <option value="12">Мейто 2 (+12)</option>
                    <option value="15">Мейто 3 (+15)</option>
                </select>
            </div>
            
            <div class="modal-actions">
                <button id="modalAddCancelBtn" class="modal-btn modal-btn-cancel">Отмена</button>
                <button id="modalAddBtn" class="modal-btn modal-btn-add">Добавить</button>
            </div>
        </div>
    </div>
    `;
    
    // Добавляем модалку в конец body
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Получаем элементы
    const modal = document.getElementById('addItemModal');
    const categorySelect = document.getElementById('itemCategorySelect');
    
    // Обработчик изменения категории
    categorySelect.addEventListener('change', () => {
        updateItemList(categorySelect.value);
    });
    
    // Обработчики кнопок
    document.getElementById('modalAddCancelBtn').addEventListener('click', () => closeModal('addItemModal'));
    document.getElementById('modalAddBtn').addEventListener('click', addSelectedItem);
    
    // Закрытие модалки по клику на фон
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal('addItemModal');
    });
    
    // Добавляем стили для модального окна
    addModalStyles();
}

// Инициализация модального окна удаления предмета
function initRemoveItemModal() {
    const modalHtml = `
    <div id="removeItemModal" class="modal-overlay">
        <div class="modal-content">
            <h3>Удалить предмет</h3>
            
            <div class="modal-form-group">
                <label>Предмет в инвентаре:</label>
                <select id="inventoryItemSelect">
                    <option value="">Инвентарь пуст</option>
                </select>
            </div>
            
            <div class="modal-form-group">
                <label>Действие:</label>
                <select id="removeActionSelect">
                    <option value="drop">Выбросить</option>
                    <option value="sell">Продать</option>
                </select>
            </div>
            
            <div class="modal-actions">
                <button id="modalRemoveCancelBtn" class="modal-btn modal-btn-cancel">Отмена</button>
                <button id="modalRemoveBtn" class="modal-btn modal-btn-remove">Удалить</button>
            </div>
        </div>
    </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    const modal = document.getElementById('removeItemModal');
    
    document.getElementById('modalRemoveCancelBtn').addEventListener('click', () => closeModal('removeItemModal'));
    document.getElementById('modalRemoveBtn').addEventListener('click', removeSelectedItem);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal('removeItemModal');
    });
}

// Обновление списка предметов в зависимости от выбранной категории
function updateItemList(category) {
    const itemSelect = document.getElementById('itemSelect');
    itemSelect.innerHTML = '';
    
    let filteredItems = category === 'all' 
        ? allItems 
        : allItems.filter(item => item.category === category);
    
    if (filteredItems.length === 0) {
        itemSelect.innerHTML = '<option value="">Нет предметов в этой категории</option>';
        return;
    }
    
    filteredItems.forEach(item => {
        const option = document.createElement('option');
        option.value = item.name;
        option.textContent = `${item.name} (${item.weight}кг, ${item.basePrice}к)`;
        option.dataset.item = JSON.stringify(item);
        itemSelect.appendChild(option);
    });
}

// Инициализация кнопки добавления предмета
function initAddItemButton() {
    // Кнопка 📥 в панели инвентаря (первая кнопка)
    const addButton = document.querySelector('#actionBar-inventory .action-btn:first-child');
    
    if (addButton) {
        addButton.addEventListener('click', openAddModal);
    }
}

// Инициализация кнопки удаления предмета
function initRemoveItemButton() {
    // Кнопка 📤 в панели инвентаря (вторая кнопка)
    const removeButton = document.querySelector('#actionBar-inventory .action-btn:nth-child(2)');
    
    if (removeButton) {
        removeButton.addEventListener('click', openRemoveModal);
    }
}

// Инициализация кнопки экипировки
function initEquipButton() {
    // Кнопка Экип. в панели инвентаря (третья кнопка)
    const equipButton = document.querySelector('#actionBar-inventory .action-btn:nth-child(3)');
    
    if (equipButton) {
        equipButton.addEventListener('click', openEquipMainModal);
    }
}

// Открыть модальное окно добавления
function openAddModal() {
    const modal = document.getElementById('addItemModal');
    const categorySelect = document.getElementById('itemCategorySelect');
    
    // Сбрасываем значения
    categorySelect.value = 'all';
    updateItemList('all');
    
    modal.classList.add('active');
}

// Открыть модальное окно удаления
function openRemoveModal() {
    const modal = document.getElementById('removeItemModal');
    const itemSelect = document.getElementById('inventoryItemSelect');
    
    // Обновляем список предметов в инвентаре
    updateInventoryItemList();
    
    modal.classList.add('active');
}

// Закрыть модальное окно
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

// Обновить список предметов в инвентаре для удаления
function updateInventoryItemList() {
    const itemSelect = document.getElementById('inventoryItemSelect');
    itemSelect.innerHTML = '';
    
    if (inventoryItems.length === 0) {
        itemSelect.innerHTML = '<option value="">Инвентарь пуст</option>';
        return;
    }
    
    inventoryItems.forEach((item, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${item.name} (${item.weight} кг, ${item.basePrice} к)`;
        itemSelect.appendChild(option);
    });
}

// Добавить выбранный предмет в инвентарь
function addSelectedItem() {
    const itemSelect = document.getElementById('itemSelect');
    const selectedOption = itemSelect.options[itemSelect.selectedIndex];
    const quality = parseInt(document.getElementById('itemQualitySelect').value);
    
    if (!selectedOption || !selectedOption.dataset.item) {
        alert('Выберите предмет');
        return;
    }
    
    const item = JSON.parse(selectedOption.dataset.item);
    
    // Применяем качество
    item.quality = quality;
    
    // Расчет параметров по качеству
    if (item.category === 'Броня') {
        for (const part in item.protection) {
            item.protection[part].resistance = Math.round(item.protection[part].resistance + quality);
        }
    }
    
    if (item.category === 'Оружие') {
        item.baseDamageBonus = (item.baseDamageBonus || 0) + quality;
    }
    
    // Расчет цены
    item.basePrice = Math.round(item.basePrice * (1 + quality / 10));
    
    // Создаем элемент для инвентаря
    createInventoryItem(item);
    
    // Добавляем в массив инвентаря
    inventoryItems.push(item);
    
    // Закрываем модалку
    closeModal('addItemModal');
}

// Удалить выбранный предмет из инвентаря
function removeSelectedItem() {
    const itemSelect = document.getElementById('inventoryItemSelect');
    const selectedIndex = parseInt(itemSelect.value);
    
    if (isNaN(selectedIndex) || selectedIndex < 0) {
        alert('Выберите предмет');
        return;
    }
    
    // Удаляем из массива
    inventoryItems.splice(selectedIndex, 1);
    
    // Перерисовываем весь список инвентаря
    rebuildInventoryList();
    
    // Закрываем модалку
    closeModal('removeItemModal');
}

// Перестроить весь список инвентаря
function rebuildInventoryList() {
    const inventoryPanel = document.querySelector('.inventory-panel');
    inventoryPanel.innerHTML = '';
    
    inventoryItems.forEach(item => {
        createInventoryItem(item);
    });
}

// Создать элемент предмета в панели инвентаря
function createInventoryItem(item) {
    const inventoryPanel = document.querySelector('.inventory-panel');
    
    const itemElement = document.createElement('div');
    itemElement.className = 'inventory-panel-item';
    
    itemElement.innerHTML = `
        <span class="item-name">${item.name}</span>
        <span class="item-details">${item.weight} кг | ${item.basePrice} к</span>
    `;
    
    inventoryPanel.appendChild(itemElement);
}

// Расчет веса и нагрузки
function calculateInventoryWeight() {
    let totalWeight = 0;
    inventoryItems.forEach(item => totalWeight += item.weight);
    for (const slot in equippedItems) {
        if (equippedItems[slot]) totalWeight += equippedItems[slot].weight;
    }
    return totalWeight;
}

function getMaxCarryWeight() {
    return 15 + characteristics.strength.level;
}

function getOverWeightPenalty() {
    const current = calculateInventoryWeight();
    const max = getMaxCarryWeight();
    const threshold = max * 0.6;
    
    return current > threshold ? current - threshold : 0;
}

// Добавление CSS стилей для модального окна
function addModalStyles() {
    const style = document.createElement('style');
    style.textContent = `
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }
    
    .modal-overlay.active {
        display: flex;
    }
    
    .modal-content {
        background: #1a1a1a;
        padding: 24px;
        border-radius: 8px;
        width: 90%;
        max-width: 400px;
        border: 1px solid #333;
    }
    
    .modal-content h3 {
        margin-top: 0;
        margin-bottom: 20px;
        color: #fff;
        text-align: center;
    }
    
    .modal-form-group {
        margin-bottom: 16px;
    }
    
    .modal-form-group label {
        display: block;
        margin-bottom: 6px;
        color: #ccc;
        font-size: 14px;
    }
    
    .modal-form-group select {
        width: 100%;
        padding: 10px;
        background: #2d2d2d;
        border: 1px solid #444;
        border-radius: 4px;
        color: #fff;
        font-size: 14px;
    }
    
    .modal-actions {
        display: flex;
        gap: 12px;
        margin-top: 24px;
    }
    
    .modal-btn {
        flex: 1;
        padding: 12px;
        border: none;
        border-radius: 4px;
        font-size: 14px;
        cursor: pointer;
    }
    
    .modal-btn-cancel {
        background: #444;
        color: #fff;
    }
    
    .modal-btn-add {
        background: #2e7d32;
        color: #fff;
    }
    
    .modal-btn-remove {
        background: #c62828;
        color: #fff;
    }
    
    .inventory-panel-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 12px;
        border-bottom: 1px solid #333;
    }
    
    .item-details {
        color: #888;
        font-size: 12px;
    }
    `;
    
    document.head.appendChild(style);
}

// ========== СИСТЕМА ЭКИПИРОВКИ ==========

function openEquipMainModal() {
    const slotLabels = {
        head: 'Голова',
        torso: 'Тело/Броня',
        legs: 'Штаны',
        feet: 'Обувь',
        weapon1: 'Оружие 1',
        weapon2: 'Оружие 2'
    };
    
    let html = '<h3>Выберите слот</h3><div style="display: grid; gap: 8px;">';
    
    for (const slot in slotLabels) {
        const item = equippedItems[slot];
        html += `
            <button class="modal-btn modal-btn-cancel" onclick="openSlotEquipModal('${slot}')" style="text-align: left; padding: 12px 16px;">
                ${slotLabels[slot]}
                ${item ? `<span style="float:right; opacity: 0.7;">${item.name}</span>` : ''}
            </button>
        `;
    }
    
    html += `
        </div>
        <button onclick="closeEquipModal()" class="modal-btn modal-btn-cancel" style="width: 100%; margin-top: 16px;">Закрыть</button>
    `;
    
    const modal = document.createElement('div');
    modal.id = 'equipModal';
    modal.className = 'modal-overlay active';
    modal.innerHTML = `<div class="modal-content">${html}</div>`;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeEquipModal();
    });
}

function openSlotEquipModal(slot) {
    closeEquipModal();
    
    // Собираем подходящие предметы
    const suitableItems = inventoryItems.filter(item => {
        if (item.category === 'Оружие') {
            return slot === 'weapon1' || slot === 'weapon2';
        }
        if (item.category === 'Броня') {
            return slotMap[item.slot] === slot;
        }
        return false;
    });
    
    let html = `<h3>Слот: ${slot}</h3>`;
    
    if (equippedItems[slot]) {
        html += `
            <div style="padding: 12px; background: rgba(46, 125, 50, 0.2); border-radius: 4px; margin-bottom: 12px;">
                <div style="font-weight: bold;">✅ Одето: ${equippedItems[slot].name}</div>
                <button onclick="unequipItem('${slot}')" class="modal-btn modal-btn-remove" style="margin-top: 8px; width: 100%;">Снять</button>
            </div>
        `;
    }
    
    if (suitableItems.length === 0) {
        html += `<div style="color: #888; text-align: center; padding: 20px;">Нет подходящих предметов в инвентаре</div>`;
    } else {
        html += '<div style="display: grid; gap: 8px;">';
        suitableItems.forEach((item, index) => {
            html += `
                <button onclick="equipItem(${inventoryItems.indexOf(item)}, '${slot}')" class="modal-btn modal-btn-cancel" style="text-align: left; padding: 12px 16px;">
                    ${item.name}
                </button>
            `;
        });
        html += '</div>';
    }
    
    html += `
        <button onclick="openEquipMainModal();" class="modal-btn modal-btn-cancel" style="width: 100%; margin-top: 16px;">← Назад</button>
    `;
    
    const modal = document.createElement('div');
    modal.id = 'equipModal';
    modal.className = 'modal-overlay active';
    modal.innerHTML = `<div class="modal-content">${html}</div>`;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeEquipModal();
    });
}

function equipItem(itemIndex, slot) {
    const item = inventoryItems[itemIndex];
    if (!item) return;
    
    if (equippedItems[slot]) {
        inventoryItems.push(equippedItems[slot]);
    }
    
    equippedItems[slot] = item;
    inventoryItems.splice(itemIndex, 1);
    
    closeEquipModal();
    rebuildInventoryList();
    updateEquipmentScreen();
    updateCombatStats();
}

function unequipItem(slot) {
    if (!equippedItems[slot]) return;
    
    inventoryItems.push(equippedItems[slot]);
    equippedItems[slot] = null;
    
    closeEquipModal();
    rebuildInventoryList();
    updateEquipmentScreen();
    updateCombatStats();
}

function closeEquipModal() {
    if (document.getElementById('equipModal')) {
        document.getElementById('equipModal').remove();
    }
}

function updateEquipmentScreen() {
    const labels = {
        head: 'Голова',
        torso: 'Броня',
        legs: 'Штаны',
        feet: 'Обувь',
        weapon1: 'Оружие I',
        weapon2: 'Оружие II'
    };
    
    for (const slot in equippedItems) {
        const item = equippedItems[slot];
        let slotElement;
        
        if (slot === 'head') slotElement = document.querySelector('.equip-head');
        if (slot === 'torso') slotElement = document.querySelector('.equip-armor');
        if (slot === 'legs') slotElement = document.querySelector('.equip-pants');
        if (slot === 'feet') slotElement = document.querySelector('.equip-boots');
        if (slot === 'weapon1') slotElement = document.querySelector('.equip-weapon1');
        if (slot === 'weapon2') slotElement = document.querySelector('.equip-weapon2');
        
        if (slotElement) {
            const label = slotElement.querySelector('.equip-slot-label');
            if (label) {
                label.textContent = item ? item.name : labels[slot];
            }
            slotElement.classList.toggle('filled', !!item);
        }
    }
}
