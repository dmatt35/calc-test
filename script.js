let currentExpression = '';
let currentResult = '0';

// Append number to expression
function appendNumber(num) {
    if (currentResult !== '0' && currentExpression === '') {
        currentResult = '0';
    }
    currentExpression += num;
    updateDisplay();
}

// Append operation to expression
function appendOperation(op) {
    if (currentExpression === '' && currentResult !== '0') {
        currentExpression = currentResult;
    }
    
    // Prevent consecutive operators
    const lastChar = currentExpression.slice(-1);
    if (['+', '-', '*', '/', '^'].includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1);
    }
    
    currentExpression += op;
    updateDisplay();
}

// Append decimal point
function appendDecimal() {
    if (currentExpression === '' && currentResult !== '0') {
        currentExpression = currentResult;
    }
    
    // Get the last number in the expression
    const parts = currentExpression.match(/(\d+\.?\d*|[+\-*/^()])/g) || [];
    const lastPart = parts[parts.length - 1];
    
    // Only add decimal if last part is a number without decimal
    if (lastPart && /^\d+$/.test(lastPart)) {
        currentExpression += '.';
    } else if (parts.length === 0 || !/^\d/.test(lastPart)) {
        currentExpression += '0.';
    }
    
    updateDisplay();
}

// Clear all
function clearAll() {
    currentExpression = '';
    currentResult = '0';
    updateDisplay();
}

// Clear entry
function clearEntry() {
    currentExpression = '';
    updateDisplay();
}

// Update display
function updateDisplay() {
    document.getElementById('expression').textContent = currentExpression || '';
    document.getElementById('result').textContent = currentResult;
}

// Convert infix to postfix (RPN) for BEDMAS evaluation
function infixToPostfix(expression) {
    const precedence = {
        '+': 1,
        '-': 1,
        '*': 2,
        '/': 2,
        '^': 3
    };
    
    const output = [];
    const operators = [];
    
    // Tokenize the expression
    const tokens = expression.match(/(\d+\.?\d*|[+\-*/^()])/g) || [];
    
    // Handle unary minus (negative numbers)
    const processedTokens = [];
    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] === '-' && (i === 0 || tokens[i-1] === '(' || ['+', '-', '*', '/', '^'].includes(tokens[i-1]))) {
            processedTokens.push('(');
            processedTokens.push('0');
            processedTokens.push('-');
            i++;
            processedTokens.push(tokens[i]);
            processedTokens.push(')');
        } else {
            processedTokens.push(tokens[i]);
        }
    }
    
    for (let token of processedTokens) {
        if (!isNaN(token)) {
            // Number
            output.push(parseFloat(token));
        } else if (token === '(') {
            operators.push(token);
        } else if (token === ')') {
            while (operators.length > 0 && operators[operators.length - 1] !== '(') {
                output.push(operators.pop());
            }
            operators.pop(); // Remove '('
        } else if (['+', '-', '*', '/', '^'].includes(token)) {
            // Exponentiation is right-associative, so use > instead of >=
            const isRightAssociative = token === '^';
            while (
                operators.length > 0 &&
                operators[operators.length - 1] !== '(' &&
                (isRightAssociative 
                    ? precedence[operators[operators.length - 1]] > precedence[token]
                    : precedence[operators[operators.length - 1]] >= precedence[token])
            ) {
                output.push(operators.pop());
            }
            operators.push(token);
        }
    }
    
    while (operators.length > 0) {
        output.push(operators.pop());
    }
    
    return output;
}

// Evaluate postfix expression
function evaluatePostfix(postfix) {
    const stack = [];
    
    for (let token of postfix) {
        if (typeof token === 'number') {
            stack.push(token);
        } else {
            const b = stack.pop();
            const a = stack.pop();
            
            if (a === undefined || b === undefined) {
                throw new Error('Invalid expression');
            }
            
            switch (token) {
                case '+':
                    stack.push(a + b);
                    break;
                case '-':
                    stack.push(a - b);
                    break;
                case '*':
                    stack.push(a * b);
                    break;
                case '/':
                    if (b === 0) {
                        throw new Error('Division by zero');
                    }
                    stack.push(a / b);
                    break;
                case '^':
                    stack.push(Math.pow(a, b));
                    break;
            }
        }
    }
    
    if (stack.length !== 1) {
        throw new Error('Invalid expression');
    }
    
    return stack[0];
}

// Calculate result
function calculate() {
    if (currentExpression === '') {
        return;
    }
    
    try {
        // Validate parentheses
        let openCount = 0;
        for (let char of currentExpression) {
            if (char === '(') openCount++;
            if (char === ')') openCount--;
            if (openCount < 0) throw new Error('Invalid parentheses');
        }
        if (openCount !== 0) throw new Error('Invalid parentheses');
        
        // Convert to postfix and evaluate
        const postfix = infixToPostfix(currentExpression);
        const result = evaluatePostfix(postfix);
        
        // Format result
        currentResult = result % 1 === 0 ? result.toString() : result.toFixed(10).replace(/\.?0+$/, '');
        currentExpression = '';
        updateDisplay();
    } catch (error) {
        currentResult = 'Error';
        currentExpression = '';
        updateDisplay();
        setTimeout(() => {
            currentResult = '0';
            updateDisplay();
        }, 2000);
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendDecimal();
    } else if (key === '+' || key === '-') {
        appendOperation(key);
    } else if (key === '*') {
        appendOperation('*');
    } else if (key === '/') {
        event.preventDefault();
        appendOperation('/');
    } else if (key === '^') {
        appendOperation('^');
    } else if (key === '(' || key === ')') {
        appendOperation(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    } else if (key === 'Backspace') {
        if (currentExpression.length > 0) {
            currentExpression = currentExpression.slice(0, -1);
            updateDisplay();
        }
    }
});

