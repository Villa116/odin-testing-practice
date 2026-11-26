export function analyzeArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error('Expected a non-empty array of numbers');
  }

  const sum = arr.reduce((total, value) => total + value, 0);

  return {
    average: sum / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
}