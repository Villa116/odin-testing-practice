import { analyzeArray } from '../src/analyzeArray.js';

describe('analyzeArray', () => {
  test('analyzes the Odin example array of positive integers', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test('handles negative numbers and zero', () => {
    expect(analyzeArray([-10, 0, 5, -5])).toEqual({
      average: -2.5,
      min: -10,
      max: 5,
      length: 4,
    });
  });

  test('handles a single-element array', () => {
    expect(analyzeArray([42])).toEqual({
      average: 42,
      min: 42,
      max: 42,
      length: 1,
    });
  });

  test('handles floating-point numbers', () => {
    const result = analyzeArray([0.1, 0.2, 0.3]);
    expect(result.average).toBeCloseTo(0.2, 5);
    expect(result.min).toBeCloseTo(0.1, 5);
    expect(result.max).toBeCloseTo(0.3, 5);
    expect(result.length).toBe(3);
  });

  test('throws an error for an empty array', () => {
    expect(() => analyzeArray([])).toThrow();
  });
});