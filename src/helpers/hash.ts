import * as Crypto from 'expo-crypto';

export const hash = async (input: string): Promise<string> =>
  await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, input);
