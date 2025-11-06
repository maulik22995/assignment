import { storage } from './storage';
import { StorageKeys } from '@constants/storageKeys';

interface OtpData {
  code: string;
  expiresAt: number;
  identifier: string; // email or phone
}

const OTP_EXPIRY_TIME = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

/**
 * Generate a random 6-digit OTP
 */
export const generateOtp = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP (simulated - stores in memory/storage)
 */
export const sendOtp = async (identifier: string): Promise<string> => {
  // Check rate limiting
  const rateLimitData = await storage.getData(StorageKeys.OTP_RATE_LIMIT);
  if (rateLimitData) {
    const { timestamp, count } = rateLimitData;
    const now = Date.now();
    if (now - timestamp < RATE_LIMIT_WINDOW) {
      if (count >= 3) {
        throw new Error('Too many requests. Please wait before requesting a new OTP.');
      }
      await storage.setData(StorageKeys.OTP_RATE_LIMIT, {
        timestamp,
        count: count + 1,
      });
    } else {
      await storage.setData(StorageKeys.OTP_RATE_LIMIT, {
        timestamp: now,
        count: 1,
      });
    }
  } else {
    await storage.setData(StorageKeys.OTP_RATE_LIMIT, {
      timestamp: Date.now(),
      count: 1,
    });
  }

  // Generate and store OTP
  const code = generateOtp();
  const otpData: OtpData = {
    code,
    expiresAt: Date.now() + OTP_EXPIRY_TIME,
    identifier,
  };

  await storage.setData(StorageKeys.OTP_DATA, otpData);

  // In a real app, you would send this via SMS/Email service
  console.log(`[MOCK] OTP for ${identifier}: ${code}`);

  return code;
};

/**
 * Verify OTP
 */
export const verifyOtp = async (
  code: string,
  identifier: string
): Promise<boolean> => {
  const otpData = await storage.getData(StorageKeys.OTP_DATA) as OtpData | null;

  if (!otpData) {
    throw new Error('OTP not found. Please request a new OTP.');
  }

  if (otpData.identifier !== identifier) {
    throw new Error('OTP mismatch. Please use the OTP sent to this identifier.');
  }

  if (Date.now() > otpData.expiresAt) {
    await storage.deleteStorage(StorageKeys.OTP_DATA);
    throw new Error('OTP has expired. Please request a new OTP.');
  }

  if (otpData.code !== code) {
    throw new Error('Invalid OTP. Please try again.');
  }

  // Clear OTP after successful verification
  await storage.deleteStorage(StorageKeys.OTP_DATA);
  await storage.deleteStorage(StorageKeys.OTP_RATE_LIMIT);

  return true;
};

/**
 * Clear OTP data (cleanup)
 */
export const clearOtp = async (): Promise<void> => {
  await storage.deleteStorage(StorageKeys.OTP_DATA);
  await storage.deleteStorage(StorageKeys.OTP_RATE_LIMIT);
};

