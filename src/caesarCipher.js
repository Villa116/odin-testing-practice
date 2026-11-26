const ALPHABET_SIZE = 26;
const UPPERCASE_A = 65;
const UPPERCASE_Z = 90;
const LOWERCASE_A = 97;
const LOWERCASE_Z = 122;

function normalizeShift(shift) {
  return ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
}

function shiftChar(char, normalizedShift) {
  const code = char.charCodeAt(0);

  if (code >= UPPERCASE_A && code <= UPPERCASE_Z) {
    const offset = (code - UPPERCASE_A + normalizedShift) % ALPHABET_SIZE;
    return String.fromCharCode(UPPERCASE_A + offset);
  }

  if (code >= LOWERCASE_A && code <= LOWERCASE_Z) {
    const offset = (code - LOWERCASE_A + normalizedShift) % ALPHABET_SIZE;
    return String.fromCharCode(LOWERCASE_A + offset);
  }

  return char;
}

export function caesarCipher(string, shift) {
  const normalizedShift = normalizeShift(shift);
  return [...string].map((char) => shiftChar(char, normalizedShift)).join('');
}