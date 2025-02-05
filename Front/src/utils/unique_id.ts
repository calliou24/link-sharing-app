export function generateUniqueId(): number {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0]; // Returns a random 32-bit integer
}
