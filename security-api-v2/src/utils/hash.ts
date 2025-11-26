import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

/**
 * Hash password using bcrypt
 */
export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * Compare password with hash
 */
export const comparePassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

/**
 * Hash password using MD5 (legacy support)
 * @deprecated Use hashPassword instead
 */
export const hashPasswordMD5 = (password: string): string => {
  // Note: This is for backward compatibility only
  // In production, migrate all passwords to bcrypt
  const crypto = require('crypto');
  return crypto.createHash('md5').update(password).digest('hex');
};

