/**
 * USELESS CALCULATOR LOGIC
 * Mathematically legal. Practically pointless.
 * Made By : ahmedosama2013b@gmail.com
 */

// --- DATA: Categorized Useless Units ---
const uselessUnits = [
    // --- LENGTH UNITS ---
    { id: 'banana', type: 'length', emoji: '🍌', name: 'Banana Mode', unitName: 'BANANAS TALL', desc: 'How many bananas tall are you?', constant: 0.18, msg: 'Honestly, that\'s more bananas than expected' },
    { id: 'penguin_height', type: 'length', emoji: '🐧', name: 'Penguin Height Mode', unitName: 'PENGUINS TALL', desc: 'Measure yourself in penguins tall.', constant: 1.1, msg: 'March of the penguins, right over this height' },
    { id: 'pencil', type: 'length', emoji: '✏️', name: 'Pencil Mode', unitName: 'PENCILS STACKED', desc: 'Average pencils stacked together end-to-end.', constant: 0.19, msg: 'Time to draw some ridiculous conclusions' },
    { id: 'brick', type: 'length', emoji: '🧱', name: 'Brick Mode', unitName: 'BRICKS TALL', desc: 'How many bricks tall something is.', constant: 0.20, msg: 'Stacking up nicely.' },
    { id: 'cat_length', type: 'length', emoji: '🐈', name: 'Cat Length Mode', unitName: 'CATS LONG', desc: 'How many cats long something is.', constant: 0.45, msg: 'Purr-fectly useless length measurement' },
    { id: 'ant', type: 'length', emoji: '🐜', name: 'Ant Mode', unitName: 'ANTS LONG', desc: 'How many ants long an object is.', constant: 0.005, msg: 'What is this, a calculation for ants?!' },
    
    // --- WEIGHT UNITS ---
    { id: 'duck', type: 'weight', emoji: '🦆', name: 'Duck Weight Mode', unitName: 'RUBBER DUCKS WEIGHED', desc: 'How many rubber ducks your weight equals.', constant: 0.05, msg: 'Quack. That\'s a whole lot of rubber' },
    { id: 'potato', type: 'weight', emoji: '🥔', name: 'Potato Weight Mode', unitName: 'POTATOES WEIGHED', desc: 'How many potatoes your weight equals.', constant: 0.15, msg: 'Boil \'em, mash \'em, stick \'em in a math equation' },
    { id: 'penguin_weight', type: 'weight', emoji: '🐧', name: 'Penguin Weight Mode', unitName: 'PENGUINS WEIGHED', desc: 'How many emperor penguins you weigh.', constant: 30.0, msg: 'Heavyweight penguin champion right here' },
    { id: 'pizza', type: 'weight', emoji: '🍕', name: 'Pizza Weight Mode', unitName: 'PIZZAS WEIGHED', desc: 'How many large pizzas your weight equals.', constant: 0.80, msg: 'Cowabunga! That\'s a delicious weight' },
    { id: 'cat_weight', type: 'weight', emoji: '🐈', name: 'Cat Weight Mode', unitName: 'CATS WEIGHED', desc: 'How many average domestic cats you weigh.', constant: 4.5, msg: 'That\'s a lot of felines on a scale' }
];

// --- DOM ELEMENTS ---
const elements = {
    input: document.getElementById('user-input'),
    errorMsg: document.getElementById('error-message'),
    surpriseBtn: document.getElementById('surprise-btn'),
    cardsGrid: document.getElementById('cards-grid'),
    categoryTitle: document.getElementById('category-title'),
    
    // Result Section
    resultSection: document.getElementById('result-section'),
    resultEmoji: document.getElementById('result-emoji'),
    resultNumber: document.getElementById('result-number'),
    resultUnitName: document.getElementById('result-unit-name'),
    resultMessage: document.getElementById('result-message'),
    usefulnessValue: document.getElementById('usefulness-value'),
    
    // History Section
    historyList: document.getElementById('history-list'),
    clearHistoryBtn: document.getElementById('clear-history-btn'),
    emptyHistoryMsg: document.getElementById('empty-history-msg')
};

// --- CUSTOM SELECT STATE ---
const selectState = {
    value: "0.01",
    type: "length",
    text: "Centimeters (cm)",
    isOpen: false,
    focusedIndex: -1
};

// Tracks the last surprise unit ID to prevent repeating it consecutively
let lastSurpriseUnitId = null;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initCustomSelect();
    updateCardDisplay();
    loadHistory();
    setupEventListeners();
});

function setupEventListeners() {
    elements.surpriseBtn.addEventListener('click', handleSurpriseMe);
    elements.clearHistoryBtn.addEventListener('click', clearHistory);
    
    elements.input.addEventListener('input', () => {
        elements.errorMsg.textContent = '';
        elements.errorMsg.classList.remove('shake');
    });
}

// --- CUSTOM SELECT LOGIC ---
function initCustomSelect() {
    const customSelect = document.getElementById('custom-unit-select');
    const trigger = customSelect.querySelector('.select-trigger');
    const selectedTextEl = customSelect.querySelector('.selected-text');
    const options = customSelect.querySelectorAll('.option');
    
    const toggleSelect = (forceState) => {
        selectState.isOpen = forceState !== undefined ? forceState : !selectState.isOpen;
        if (selectState.isOpen) {
            customSelect.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
            // Reset focus index to currently selected option
            const selectedIdx = Array.from(options).findIndex(o => o.classList.contains('selected'));
            selectState.focusedIndex = selectedIdx >= 0 ? selectedIdx : 0;
            updateFocusVisuals();
        } else {
            customSelect.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
            selectState.focusedIndex = -1;
            updateFocusVisuals();
            trigger.focus();
        }
    };

    const selectOption = (optionEl) => {
        options.forEach(opt => {
            opt.classList.remove('selected');
            opt.setAttribute('aria-selected', 'false');
        });
        optionEl.classList.add('selected');
        optionEl.setAttribute('aria-selected', 'true');
        
        selectState.value = optionEl.dataset.value;
        selectState.type = optionEl.dataset.type;
        selectState.text = optionEl.textContent.trim();
        
        // Reset last surprise unit when changing categories/units
        lastSurpriseUnitId = null;
        
        selectedTextEl.textContent = selectState.text;
        updateCardDisplay();
        toggleSelect(false);
    };

    const updateFocusVisuals = () => {
        options.forEach((opt, idx) => {
            if (idx === selectState.focusedIndex) {
                opt.classList.add('focused');
                opt.scrollIntoView({ block: 'nearest' });
            } else {
                opt.classList.remove('focused');
            }
        });
    };

    // Click interactions
    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        toggleSelect();
    });

    options.forEach((option, index) => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            selectOption(option);
        });
        
        option.addEventListener('mouseenter', () => {
            selectState.focusedIndex = index;
            updateFocusVisuals();
        });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!customSelect.contains(e.target) && selectState.isOpen) {
            toggleSelect(false);
        }
    });

    // Keyboard Accessibility
    customSelect.addEventListener('keydown', (e) => {
        if (!selectState.isOpen) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                e.preventDefault();
                toggleSelect(true);
            }
            return;
        }

        if (e.key === 'Escape') {
            toggleSelect(false);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectState.focusedIndex = (selectState.focusedIndex + 1) % options.length;
            updateFocusVisuals();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectState.focusedIndex = (selectState.focusedIndex - 1 + options.length) % options.length;
            updateFocusVisuals();
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (selectState.focusedIndex >= 0) {
                selectOption(options[selectState.focusedIndex]);
            }
        }
    });
}

// Update cards based on current custom select state
function updateCardDisplay() {
    const currentType = selectState.type;
    const filteredUnits = uselessUnits.filter(u => u.type === currentType);
    
    elements.categoryTitle.textContent = currentType === 'length' 
        ? '📏 Available Length Calculations' 
        : '⚖️ Available Weight Calculations';
    
    renderCards(filteredUnits);
}

// --- RENDERING CARDS ---
function renderCards(unitsToRender) {
    elements.cardsGrid.innerHTML = '';
    
    unitsToRender.forEach((unit, index) => {
        const card = document.createElement('div');
        card.className = 'calc-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <div class="card-emoji">${unit.emoji}</div>
            <h3 class="card-title">${unit.name}</h3>
            <p class="card-desc">${unit.desc}</p>
        `;
        
        card.addEventListener('click', () => performCalculation(unit));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                performCalculation(unit);
            }
        });
        
        elements.cardsGrid.appendChild(card);
    });
}

// --- CORE CALCULATION LOGIC ---
function performCalculation(unit) {
    const rawValue = parseFloat(elements.input.value);
    const unitMultiplier = parseFloat(selectState.value);
    
    // Validation
    if (isNaN(rawValue) || rawValue <= 0) {
        showError("Whoa there. Please enter a valid number greater than 0.");
        return;
    }
    
    // Convert base input value using constant multiplier
    const baseValue = rawValue * unitMultiplier;
    const resultValue = baseValue / unit.constant;
    
    displayResult(unit, resultValue);
    saveToHistory(unit, rawValue, resultValue);
}

function handleSurpriseMe() {
    const rawValue = parseFloat(elements.input.value);
    if (isNaN(rawValue) || rawValue <= 0) {
        showError("I can't surprise you without a valid number first!");
        return;
    }
    
    const availableUnits = uselessUnits.filter(u => u.type === selectState.type);
    
    // Filter out the last selected unit to prevent consecutive repeats (if multiple exist)
    let filteredUnits = availableUnits;
    if (availableUnits.length > 1 && lastSurpriseUnitId) {
        filteredUnits = availableUnits.filter(u => u.id !== lastSurpriseUnitId);
    }
    
    const randomUnit = filteredUnits[Math.floor(Math.random() * filteredUnits.length)];
    lastSurpriseUnitId = randomUnit.id; // Remember this unit
    
    performCalculation(randomUnit);
}

function showError(message) {
    elements.errorMsg.textContent = message;
    elements.errorMsg.classList.remove('shake');
    void elements.errorMsg.offsetWidth; // Trigger reflow
    elements.errorMsg.classList.add('shake');
}

function displayResult(unit, finalValue) {
    elements.resultSection.classList.remove('hidden');
    
    elements.resultEmoji.textContent = unit.emoji;
    elements.resultUnitName.textContent = unit.unitName;
    elements.resultMessage.textContent = unit.msg;
    
    // Random ridiculously tiny percentage
    const randomUsefulness = (Math.random() * 0.0009 + 0.0001).toFixed(4);
    elements.usefulnessValue.textContent = `${randomUsefulness}%`;
    
    // Animate the result counter
    animateValue(elements.resultNumber, 0, finalValue, 1200);
    
    setTimeout(() => {
        elements.resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// Animated counting number function
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    
    const formatNumber = (num) => {
        if (num >= 100) return Math.floor(num).toLocaleString();
        return num.toFixed(1);
    };

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = start + (end - start) * easeProgress;
        
        obj.innerHTML = formatNumber(currentVal);
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = formatNumber(end);
            obj.style.transform = 'scale(1.15)';
            obj.style.transition = 'transform 0.2s ease-out';
            setTimeout(() => {
                obj.style.transform = 'scale(1)';
            }, 200);
        }
    };
    window.requestAnimationFrame(step);
}

// --- LOCAL STORAGE & HISTORY ---
function saveToHistory(unit, inputVal, resultVal) {
    // Extract symbol (e.g., 'cm', 'kg') from the custom select text using regex
    const unitSymbolMatch = selectState.text.match(/\((.*?)\)/);
    const unitSymbol = unitSymbolMatch ? unitSymbolMatch[1] : '';

    const historyItem = {
        id: Date.now(),
        emoji: unit.emoji,
        input: inputVal,
        inputUnitText: unitSymbol,
        result: resultVal >= 100 ? Math.floor(resultVal).toLocaleString() : resultVal.toFixed(1),
        unitName: unit.unitName
    };
    
    let history = JSON.parse(localStorage.getItem('uselessHistory')) || [];
    history.unshift(historyItem);
    
    if (history.length > 5) history.pop();
    
    localStorage.setItem('uselessHistory', JSON.stringify(history));
    renderHistory();
}

function loadHistory() {
    renderHistory();
}

function renderHistory() {
    let history = JSON.parse(localStorage.getItem('uselessHistory')) || [];
    elements.historyList.innerHTML = '';
    
    if (history.length === 0) {
        elements.emptyHistoryMsg.classList.add('show');
    } else {
        elements.emptyHistoryMsg.classList.remove('show');
        
        history.forEach(item => {
            const li = document.createElement('li');
            li.className = 'history-item';
            li.innerHTML = `
                <div class="history-item-emoji">${item.emoji}</div>
                <div class="history-item-text">
                    ${item.input} ${item.inputUnitText} &rarr; 
                    <span class="history-item-result">${item.result} ${item.unitName}</span>
                </div>
            `;
            elements.historyList.appendChild(li);
        });
    }
}

function clearHistory() {
    localStorage.removeItem('uselessHistory');
    renderHistory();
}