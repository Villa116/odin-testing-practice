import { calculator } from '../src/calculator.js';

describe('calculator', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('adds negative numbers and zero', () => {
      expect(calculator.add(-4, -6)).toBe(-10);
      expect(calculator.add(-4, 7)).toBe(3);
      expect(calculator.add(0, 5)).toBe(5);
    });

    test('adds floating-point numbers accurately', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe('subtract', () => {
    test('subtracts two positive numbers', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
      expect(calculator.subtract(3, 8)).toBe(-5);
    });

    test('handles negative inputs', () => {
      expect(calculator.subtract(5, -3)).toBe(8);
      expect(calculator.subtract(-6, 4)).toBe(-10);
      expect(calculator.subtract(-6, -4)).toBe(-2);
    });
  });

  describe('divide', () => {
    test('divides two numbers cleanly', () => {
      expect(calculator.divide(20, 4)).toBe(5);
    });

    test('divides negative numbers and produces decimals', () => {
      expect(calculator.divide(-9, 2)).toBe(-4.5);
      expect(calculator.divide(1, 3)).toBeCloseTo(0.333333, 5);
    });

    test('throws an error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow();
    });
  });

  describe('multiply', () => {
    test('multiplies two positive numbers', () => {
      expect(calculator.multiply(6, 7)).toBe(42);
    });

    test('handles negative numbers and zero', () => {
      expect(calculator.multiply(-3, 4)).toBe(-12);
      expect(calculator.multiply(-3, -5)).toBe(15);
      expect(calculator.multiply(99, 0)).toBe(0);
    });
  });
});