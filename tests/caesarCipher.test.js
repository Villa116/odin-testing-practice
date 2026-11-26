import { caesarCipher } from '../src/caesarCipher.js';

describe('caesarCipher', () => {
  test('shifts lowercase letters by a given shift factor', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });

  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves letter case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('leaves punctuation, spaces, and non-alphabetical characters unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
    expect(caesarCipher('123 - test!', 5)).toBe('123 - yjxy!');
  });

  test('handles shift factors greater than 26 and zero shift', () => {
    expect(caesarCipher('xyz', 29)).toBe('abc');
    expect(caesarCipher('Hello, World!', 0)).toBe('Hello, World!');
  });

  test('handles negative shift factors and wrapping backwards', () => {
    expect(caesarCipher('def', -3)).toBe('abc');
    expect(caesarCipher('abc', -3)).toBe('xyz');
  });

  test('returns an empty string when given an empty string', () => {
    expect(caesarCipher('', 3)).toBe('');
  });
});