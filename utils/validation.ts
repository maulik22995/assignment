/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validate phone number (basic validation - accepts digits, spaces, dashes, parentheses)
 */
export const isValidPhone = (phone: string): boolean => {
  // Remove common formatting characters
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  // Check if it's 10-15 digits (international format)
  const phoneRegex = /^\+?[1-9]\d{9,14}$/;
  return phoneRegex.test(cleaned);
};

/**
 * Check if input is email or phone
 */
export const isEmail = (input: string): boolean => {
  return input.includes('@');
};

/**
 * Normalize phone number (remove formatting)
 */
export const normalizePhone = (phone: string): string => {
  return phone.replace(/[\s\-\(\)]/g, '');
};

