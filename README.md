# Calculator Application - BEDMAS

A modern, web-based calculator application that correctly implements BEDMAS (Brackets, Exponents, Division, Multiplication, Addition, Subtraction) order of operations.

## Features

- **BEDMAS Order of Operations**: Correctly handles:
  - **B**rackets (parentheses)
  - **E**xponents (^)
  - **D**ivision (÷)
  - **M**ultiplication (×)
  - **A**ddition (+)
  - **S**ubtraction (-)

- **Right-associative Exponentiation**: Handles expressions like `2^3^2` correctly as `2^(3^2)` = 512

- **Modern UI**: Clean, responsive design with gradient background

- **Keyboard Support**: Full keyboard input support:
  - Numbers: 0-9
  - Operators: +, -, *, /, ^
  - Parentheses: (, )
  - Decimal: .
  - Enter or =: Calculate
  - Escape or C: Clear all
  - Backspace: Delete last character

## How to Use

1. Open `index.html` in a web browser
2. Click buttons or use keyboard to input expressions
3. Press `=` or `Enter` to calculate
4. Use `C` to clear all, or `CE` to clear current entry

## Examples

- `2 + 3 * 4` = 14 (multiplication first)
- `(2 + 3) * 4` = 20 (brackets first)
- `2^3^2` = 512 (right-associative exponentiation)
- `10 / 2 + 3` = 8 (division before addition)

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling and layout
- `script.js` - Calculator logic with BEDMAS implementation

