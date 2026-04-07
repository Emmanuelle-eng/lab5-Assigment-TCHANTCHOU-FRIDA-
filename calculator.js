
// Simple calculator module
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

function power(base, exponent) {
  if (typeof base !== 'number' || typeof exponent !== 'number') {
    throw new Error('Both base and exponent must be numbers');
  }
  return Math.pow(base, exponent);
}

function squareRoot(number) {
  if (number < 0) {
    throw new Error('Cannot calculate square root of negative number');
  }
  return Math.sqrt(number);
}

module.exports = { add, subtract, multiply, divide, power, squareRoot };
