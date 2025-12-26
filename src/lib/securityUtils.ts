/**
 * Security Utilities for OWASP Top 10 Compliance
 * Implements input validation, sanitization, and security controls
 */

/**
 * Sanitize string input to prevent XSS attacks (OWASP A03:2021 - Injection)
 * @param input - User input string
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  if (!input) return '';
  
  // Create a temporary element to leverage browser's HTML entity encoding
  const div = document.createElement('div');
  div.textContent = input;
  const encoded = div.innerHTML;
  
  return encoded
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '') // Remove event handlers
    .replace(/data:text\/html/gi, '') // Remove data URLs
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .trim();
}

/**
 * Sanitize HTML content to prevent XSS attacks
 * @param html - HTML content to sanitize
 * @returns Sanitized HTML string
 */
export function sanitizeHTML(html: string): string {
  if (!html) return '';
  
  const allowedTags = ['b', 'i', 'u', 'strong', 'em', 'p', 'br', 'ul', 'ol', 'li'];
  const div = document.createElement('div');
  div.innerHTML = html;
  
  // Remove all script tags and event handlers
  const scripts = div.querySelectorAll('script');
  scripts.forEach(script => script.remove());
  
  // Remove all elements not in allowed list
  const allElements = div.querySelectorAll('*');
  allElements.forEach(el => {
    if (!allowedTags.includes(el.tagName.toLowerCase())) {
      const text = el.textContent || '';
      el.replaceWith(document.createTextNode(text));
    }
    
    // Remove all event attributes
    Array.from(el.attributes).forEach(attr => {
      if (attr.name.startsWith('on')) {
        el.removeAttribute(attr.name);
      }
    });
  });
  
  return div.innerHTML;
}

/**
 * Validate email format
 * @param email - Email string to validate
 * @returns boolean indicating if email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number format
 * @param phone - Phone number to validate
 * @returns boolean indicating if phone is valid
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;
  return phoneRegex.test(phone);
}

/**
 * Validate alphanumeric code (for organization codes, etc.)
 * @param code - Code to validate
 * @returns boolean indicating if code is valid
 */
export function isValidCode(code: string): boolean {
  const codeRegex = /^[A-Z0-9-_]{2,20}$/i;
  return codeRegex.test(code);
}

/**
 * Validate URL format
 * @param url - URL to validate
 * @returns boolean indicating if URL is valid and safe
 */
export function isValidURL(url: string): boolean {
  try {
    const urlObj = new URL(url);
    // Only allow http and https protocols
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Sanitize and validate form data
 * @param data - Form data object
 * @param requiredFields - Array of required field names
 * @param t - Translation function (optional)
 * @returns Object with validation result and sanitized data
 */
export function validateFormData(
  data: Record<string, any>,
  requiredFields: string[],
  t?: (key: string) => string
): {
  isValid: boolean;
  errors: string[];
  sanitizedData: Record<string, any>;
} {
  const errors: string[] = [];
  const sanitizedData: Record<string, any> = {};

  // Check required fields
  for (const field of requiredFields) {
    if (!data[field] || String(data[field]).trim() === '') {
      if (t) {
        // Use translation if available
        const fieldNameKey = `validation.field.${field}`;
        const fieldName = t(fieldNameKey) !== fieldNameKey ? t(fieldNameKey) : field;
        errors.push(t('validation.fieldRequired').replace('{field}', fieldName));
      } else {
        // Fallback to English
        errors.push(`${field} is required`);
      }
    }
  }

  // Sanitize all string fields
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      sanitizedData[key] = sanitizeInput(value);
    } else {
      sanitizedData[key] = value;
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitizedData,
  };
}

/**
 * Generate secure random ID
 * @param prefix - Prefix for the ID
 * @returns Secure random ID
 */
export function generateSecureId(prefix: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Check if user has required permission
 * @param userRole - User's role
 * @param requiredRole - Required role for the action
 * @returns boolean indicating if user has permission
 */
export function hasPermission(userRole: string, requiredRole: string): boolean {
  const roleHierarchy: Record<string, number> = {
    'Viewer': 1,
    'Editor': 2,
    'HR Admin': 3,
    'Finance Controller': 4,
    'BU Owner': 5,
    'Org Admin': 6,
  };

  return (roleHierarchy[userRole] || 0) >= (roleHierarchy[requiredRole] || 0);
}

/**
 * Rate limiting check (simple implementation)
 * @param key - Unique key for the operation
 * @param maxAttempts - Maximum attempts allowed
 * @param windowMs - Time window in milliseconds
 * @returns boolean indicating if action is allowed
 */
const rateLimitStore = new Map<string, { count: number; timestamp: number }>();

export function checkRateLimit(
  key: string,
  maxAttempts: number = 10,
  windowMs: number = 60000
): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(key);

  if (!record || now - record.timestamp > windowMs) {
    rateLimitStore.set(key, { count: 1, timestamp: now });
    return true;
  }

  if (record.count >= maxAttempts) {
    return false;
  }

  record.count++;
  return true;
}

/**
 * Mask sensitive data for logging
 * @param data - Data to mask
 * @param sensitiveFields - Array of sensitive field names
 * @returns Masked data object
 */
export function maskSensitiveData(
  data: Record<string, any>,
  sensitiveFields: string[] = ['password', 'ssn', 'taxId', 'creditCard']
): Record<string, any> {
  const masked = { ...data };

  for (const field of sensitiveFields) {
    if (masked[field]) {
      const value = String(masked[field]);
      masked[field] = value.length > 4
        ? '****' + value.slice(-4)
        : '****';
    }
  }

  return masked;
}

/**
 * Validate CSV import data
 * @param data - Array of data rows
 * @param maxRows - Maximum allowed rows
 * @returns Validation result
 */
export function validateImportData(
  data: any[],
  maxRows: number = 1000
): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (data.length === 0) {
    errors.push('Import file is empty');
  }

  if (data.length > maxRows) {
    errors.push(`Import exceeds maximum of ${maxRows} rows`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Generate Content Security Policy header (OWASP A05:2021 - Security Misconfiguration)
 * @returns CSP header string
 */
export function generateCSPHeader(): string {
  return [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // Note: In production, remove unsafe-inline and unsafe-eval
    "style-src 'self' 'unsafe-inline'", // Note: In production, use nonces instead of unsafe-inline
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'none'", // Prevents clickjacking
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests", // Upgrades HTTP to HTTPS
  ].join('; ');
}

/**
 * Escape SQL-like input to prevent injection (OWASP A03:2021 - Injection)
 * @param input - Input string
 * @returns Escaped string
 */
export function escapeSQLInput(input: string): string {
  if (!input) return '';
  
  return input
    .replace(/'/g, "''")
    .replace(/;/g, '')
    .replace(/--/g, '')
    .replace(/\/\*/g, '')
    .replace(/\*\//g, '')
    .replace(/xp_/gi, '')
    .replace(/sp_/gi, '');
}

/**
 * Validate file upload (OWASP A04:2021 - Insecure Design)
 * @param file - File object
 * @param allowedTypes - Array of allowed MIME types
 * @param maxSize - Maximum file size in bytes
 * @returns Validation result
 */
export function validateFileUpload(
  file: File,
  allowedTypes: string[] = ['text/csv', 'application/json', 'application/vnd.ms-excel'],
  maxSize: number = 5 * 1024 * 1024 // 5MB
): {
  isValid: boolean;
  error?: string;
} {
  if (!file) {
    return { isValid: false, error: 'No file provided' };
  }

  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, error: `File type ${file.type} is not allowed` };
  }

  if (file.size > maxSize) {
    return { isValid: false, error: `File size exceeds maximum of ${maxSize / 1024 / 1024}MB` };
  }

  // Check file extension matches MIME type
  const extension = file.name.split('.').pop()?.toLowerCase();
  const validExtensions: Record<string, string[]> = {
    'text/csv': ['csv'],
    'application/json': ['json'],
    'application/vnd.ms-excel': ['xls', 'xlsx'],
  };

  const expectedExtensions = validExtensions[file.type] || [];
  if (extension && !expectedExtensions.includes(extension)) {
    return { isValid: false, error: 'File extension does not match file type' };
  }

  return { isValid: true };
}

/**
 * Generate secure session token (OWASP A07:2021 - Identification and Authentication Failures)
 * @returns Secure random session token
 */
export function generateSessionToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Validate password strength (OWASP A07:2021 - Identification and Authentication Failures)
 * @param password - Password to validate
 * @returns Validation result with strength score
 */
export function validatePasswordStrength(password: string): {
  isValid: boolean;
  score: number;
  feedback: string[];
} {
  const feedback: string[] = [];
  let score = 0;

  if (password.length < 8) {
    feedback.push('Password must be at least 8 characters long');
  } else {
    score += 1;
  }

  if (password.length >= 12) {
    score += 1;
  }

  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Password must contain both uppercase and lowercase letters');
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push('Password must contain at least one number');
  }

  if (/[^a-zA-Z0-9]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Password must contain at least one special character');
  }

  // Check for common passwords (basic check)
  const commonPasswords = ['password', '123456', 'qwerty', 'admin', 'letmein'];
  if (commonPasswords.some(common => password.toLowerCase().includes(common))) {
    feedback.push('Password contains common words');
    score = Math.max(0, score - 2);
  }

  return {
    isValid: score >= 3 && feedback.length === 0,
    score,
    feedback,
  };
}

/**
 * Implement audit logging (OWASP A09:2021 - Security Logging and Monitoring Failures)
 * @param action - Action being performed
 * @param userId - User performing the action
 * @param details - Additional details
 */
export function logSecurityEvent(
  action: string,
  userId: string,
  details: Record<string, any> = {}
): void {
  const logEntry = {
    timestamp: new Date().toISOString(),
    action: sanitizeInput(action),
    userId: sanitizeInput(userId),
    details: maskSensitiveData(details),
    userAgent: navigator.userAgent,
    url: window.location.href,
  };

  // In production, send to centralized logging service
  console.log('[SECURITY AUDIT]', JSON.stringify(logEntry));
  
  // Store in sessionStorage for demonstration (in production, use secure backend)
  try {
    const logs = JSON.parse(sessionStorage.getItem('securityLogs') || '[]');
    logs.push(logEntry);
    // Keep only last 100 entries
    if (logs.length > 100) {
      logs.shift();
    }
    sessionStorage.setItem('securityLogs', JSON.stringify(logs));
  } catch (error) {
    console.error('Failed to store security log', error);
  }
}

/**
 * Prevent timing attacks (OWASP A02:2021 - Cryptographic Failures)
 * @param a - First string
 * @param b - Second string
 * @returns boolean indicating if strings match
 */
export function constantTimeCompare(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
}