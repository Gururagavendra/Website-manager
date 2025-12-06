import * as Crypto from 'expo-crypto';

const ENCRYPTION_KEY = process.env.EXPO_PUBLIC_ENCRYPTION_KEY || '';

/**
 * Simple encryption utility using expo-crypto
 * Note: For production, use a more robust encryption method on the backend
 */
export const encryptApiKey = async (apiKey: string): Promise<string> => {
  try {
    // In production, this should be done on the backend with proper encryption
    // For now, we'll use base64 encoding with a simple XOR cipher
    const key = ENCRYPTION_KEY;
    let encrypted = '';
    
    for (let i = 0; i < apiKey.length; i++) {
      encrypted += String.fromCharCode(
        apiKey.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      );
    }
    
    return btoa(encrypted);
  } catch (error) {
    console.error('Encryption error:', error);
    throw error;
  }
};

/**
 * Simple decryption utility
 * Note: For production, use a more robust decryption method on the backend
 */
export const decryptApiKey = async (encryptedKey: string): Promise<string> => {
  try {
    const key = ENCRYPTION_KEY;
    const decoded = atob(encryptedKey);
    let decrypted = '';
    
    for (let i = 0; i < decoded.length; i++) {
      decrypted += String.fromCharCode(
        decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      );
    }
    
    return decrypted;
  } catch (error) {
    console.error('Decryption error:', error);
    throw error;
  }
};

/**
 * Generate a random encryption key
 */
export const generateEncryptionKey = async (): Promise<string> => {
  const randomBytes = await Crypto.getRandomBytesAsync(32);
  return btoa(String.fromCharCode(...randomBytes));
};
