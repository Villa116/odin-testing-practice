import { capitalize } from '../src/capitalize.js';

describe('capitalize', () => {
  test('capitalizes the first character of a lowercase string', () => {
    expect(capitalize('odin')).toBe('Odin');
  });

  test('leaves an already capitalized string unchanged', () => {
    expect(capitalize('Odin')).toBe('Odin');
  });

  test('preserves casing of the rest of the string', () => {
    expect(capitalize('jAvAsCrIpT')).toBe('JAvAsCrIpT');
  });

  test('handles a single-character string', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('returns an empty string when given an empty string', () => {
    expect(capitalize('')).toBe('');
  });

  test('handles strings starting with spaces or punctuation', () => {
    expect(capitalize(' hello')).toBe(' hello');
    expect(capitalize('!hey')).toBe('!hey');
  });
});