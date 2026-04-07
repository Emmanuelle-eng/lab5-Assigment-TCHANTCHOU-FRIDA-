const { add, subtract, multiply, divide, power, squareRoot } = require('./calculator');

describe('Calculator Module', () => {
  describe('add', () => {
    test('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should add negative numbers', () => {
      expect(add(-1, -2)).toBe(-3);
    });

    test('should add zero correctly', () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('should subtract two numbers', () => {
      expect(subtract(10, 3)).toBe(7);
    });

    test('should handle negative results', () => {
      expect(subtract(5, 10)).toBe(-5);
    });
  });

  describe('multiply', () => {
    test('should multiply two positive numbers', () => {
      expect(multiply(4, 5)).toBe(20);
    });

    test('should multiply by zero', () => {
      expect(multiply(100, 0)).toBe(0);
    });

    test('should multiply negative numbers', () => {
      expect(multiply(-3, 4)).toBe(-12);
    });
  });

  describe('divide', () => {
    test('should divide two numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => divide(10, 0)).toThrow('Division by zero is not allowed');
    });

    test('should handle decimal results', () => {
      expect(divide(5, 2)).toBe(2.5);
    });
  });

  describe('power', () => {
    test('should calculate power of positive numbers', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('should handle power of zero', () => {
      expect(power(5, 0)).toBe(1);
    });

    test('should handle negative exponents', () => {
      expect(power(2, -1)).toBe(0.5);
    });

    test('should handle decimal bases', () => {
      expect(power(4, 0.5)).toBe(2);
    });

    test('should handle power of one', () => {
      expect(power(7, 1)).toBe(7);
    });

    test('should throw error for non-numeric base', () => {
      expect(() => power('2', 3)).toThrow('Both base and exponent must be numbers');
    });

    test('should throw error for non-numeric exponent', () => {
      expect(() => power(2, '3')).toThrow('Both base and exponent must be numbers');
    });
  });

  describe('squareRoot', () => {
    test('should calculate square root of perfect squares', () => {
      expect(squareRoot(9)).toBe(3);
      expect(squareRoot(16)).toBe(4);
    });

    test('should calculate square root of zero', () => {
      expect(squareRoot(0)).toBe(0);
    });

    test('should calculate square root of decimal results', () => {
      expect(squareRoot(2)).toBeCloseTo(1.414, 3);
    });

    test('should throw error for negative numbers', () => {
      expect(() => squareRoot(-1)).toThrow('Cannot calculate square root of negative number');
    });
  });
});
