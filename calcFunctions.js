// Calculator state
let currentValue = '0';
let previousValue = null;
let operation = null;
let shouldResetDisplay = false;

// Get display element using getElementById
const display = document.getElementById('display');

// Update display
function updateDisplay() {
    const displayElement = document.getElementById('display');
    displayElement.textContent = currentValue;
}

// Append number to display
function appendNumber(number) {
    const displayElement = document.getElementById('display');
    
    if (shouldResetDisplay) {
        currentValue = '0';
        shouldResetDisplay = false;
    }
    
    // Handle decimal point
    if (number === '.') {
        if (currentValue.includes('.')) return;
        if (currentValue === '0') {
            currentValue = '0.';
        } else {
            currentValue += '.';
        }
    } else {
        // Handle number input
        if (currentValue === '0') {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }
    
    updateDisplay();
}

// Clear display
function clearDisplay() {
    currentValue = '0';
    previousValue = null;
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Toggle sign (+/-)
function toggleSign() {
    if (currentValue === '0') return;
    
    if (currentValue.startsWith('-')) {
        currentValue = currentValue.substring(1);
    } else {
        currentValue = '-' + currentValue;
    }
    
    updateDisplay();
}

// Percentage
function percentage() {
    const value = parseFloat(currentValue);
    currentValue = String(value / 100);
    updateDisplay();
}

// Set operation
function setOperation(op) {
    if (previousValue === null) {
        previousValue = currentValue;
        operation = op;
        shouldResetDisplay = true;
    } else if (operation) {
        calculate();
        operation = op;
        previousValue = currentValue;
        shouldResetDisplay = true;
    }
}

// Perform calculation
function calculate() {
    if (operation === null || previousValue === null) return;
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;
    
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                currentValue = 'Error';
                updateDisplay();
                previousValue = null;
                operation = null;
                shouldResetDisplay = true;
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Format result to avoid floating point errors
    if (result.toString().includes('.')) {
        result = parseFloat(result.toFixed(10));
    }
    
    currentValue = String(result);
    previousValue = null;
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Numbers and decimal
    if ((key >= '0' && key <= '9') || key === '.') {
        appendNumber(key);
    }
    
    // Operations
    if (key === '+' || key === '-' || key === '*' || key === '/') {
        const opMap = {
            '+': '+',
            '-': '-',
            '*': '×',
            '/': '÷'
        };
        setOperation(opMap[key]);
    }
    
    // Enter or equals
    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    
    // Escape or clear
    if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
    
    // Backspace
    if (key === 'Backspace') {
        if (currentValue.length > 1) {
            currentValue = currentValue.slice(0, -1);
        } else {
            currentValue = '0';
        }
        updateDisplay();
    }
    
    // Percentage
    if (key === '%') {
        percentage();
    }
});

// Initialize display on page load
window.onload = function() {
    updateDisplay();
};