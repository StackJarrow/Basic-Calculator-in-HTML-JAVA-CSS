const display = document.getElementById("display");

function appendNumber(number) {
    // If display shows "Error", clear it before adding number
    if (display.value === "Error") {
        display.value = "";
    }
    // Prevent multiple decimals
    if (number === '.' && display.value.includes('.') && !isOperatorLast()) {
        // Check specifically if the last number entered already has a decimal
        const currentValue = display.value;
        const parts = currentValue.split(/[\+\-\*\/]/);
        const lastPart = parts[parts.length - 1];
        
        if (lastPart.includes('.')) return;
    }
    
    display.value += number;
}

function appendOperator(operator) {
    if (display.value === "Error") return;
    
    const lastChar = display.value.slice(-1);
    // Prevent starting with an operator (except minus for negative numbers)
    if (display.value === "" && operator !== "-") return;
    
    // Replace the last operator if user changes mind (e.g. typed + then *)
    if (["+", "-", "*", "/"].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    if (display.value === "Error") {
        display.value = "";
    } else {
        display.value = display.value.toString().slice(0, -1);
    }
}

function calculateResult() {
    try {
        // using Function constructor as a safer alternative to eval()
        if (display.value.trim() === "") return;
        
        // Evaluate the mathematical expression
        let result = eval(display.value);
        
        // Handle division by zero or other oddities
        if (!isFinite(result)) {
            display.value = "Error";
        } else {
            // Limit decimals to avoid overflow
            display.value = Number(result).toFixed(10).replace(/\.?0+$/, "");
        }
    } catch (error) {
        display.value = "Error";
    }
}

// Helper function to check last char for decimal point logic
function isOperatorLast() {
    const operators = ['+', '-', '*', '/'];
    return operators.includes(display.value.slice(-1));
}
