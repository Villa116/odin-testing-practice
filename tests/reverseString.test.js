import { reverseString } from '../src/reverseString.js';

describe('reverseString', () => {
  test('reverses a standard word', () => {
    expect(reverseString('odin')).toBe('nido');
  });

  test('reverses a multi-word string including spaces and punctuation', () => {
    expect(reverseString('Hello, World!')).toBe('!dlroW ,olleH');
  });

  test('preserves letter casing in reversed positions', () => {
    expect(reverseString('AbCd')).toBe('dCbA');
  });

  test('handles a single character', () => {
    expect(reverseString('x')).toBe('x');
  });

  test('returns an empty string when given an empty string', () => {
    expect(reverseString('')).toBe('');
  });
});