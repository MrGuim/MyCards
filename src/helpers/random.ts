import * as Crypto from 'expo-crypto';

export async function getRandomValue() {
  // Generate a random 32-bit integer
  const randomBytes = await Crypto.getRandomBytesAsync(4); // 4 bytes = 32 bits

  // Convert the byte array to an integer
  const randomNumber =
    (randomBytes[0] << 24) |
    (randomBytes[1] << 16) |
    (randomBytes[2] << 8) |
    randomBytes[3];

  // Convert the integer to a floating point number between 0 and 1
  // We use 2^32 (0xFFFFFFFF + 1) because we are using 32-bit integer
  const randomValue = randomNumber / (0xffffffff + 1);

  return randomValue;
}

export const generateRandomHex = (size: number): string =>
  [...Array(size)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('');

export const uuidv4 = (): string => Crypto.randomUUID();
