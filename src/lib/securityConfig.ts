/**
 * Security Configuration for OWASP Top 10 Compliance
 * Implements comprehensive security controls and best practices
 */

/**
 * Security Headers Configuration (OWASP A05:2021 - Security Misconfiguration)
 */
export const SECURITY_HEADERS = {
  // Prevents clickjacking attacks
  'X-Frame-Options': 'DENY',
  
  // Prevents MIME type sniffing
  'X-Content-Type-Options': 'nosniff',
  
  // Enables XSS protection in browsers
  'X-XSS-Protection': '1; mode=block',
  
  // Enforces HTTPS
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  
  // Referrer policy for privacy
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  
  // Permissions policy (formerly Feature-Policy)
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  
  // Content Security Policy
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // Note: Remove unsafe-* in production
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join('; '),
};

/**
 * Input Validation Rules (OWASP A03:2021 - Injection)
 */
export const VALIDATION_RULES = {
  // Alphanumeric with specific special characters
  CODE: /^[A-Z0-9-_]{2,20}$/i,
  
  // Email validation (RFC 5322 simplified)
  EMAIL: /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  
  // Phone number (international format)
  PHONE: /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/,
  
  // URL validation
  URL: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
  
  // Alphanumeric only
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  
  // Letters only
  LETTERS_ONLY: /^[a-zA-Z\s]+$/,
  
  // Numbers only
  NUMBERS_ONLY: /^[0-9]+$/,
  
  // Postal/ZIP code (flexible)
  POSTAL_CODE: /^[A-Z0-9\s-]{3,10}$/i,
  
  // Tax ID / EIN (flexible for different countries)
  TAX_ID: /^[A-Z0-9-]{5,20}$/i,
  
  // Currency code (ISO 4217)
  CURRENCY: /^[A-Z]{3}$/,
  
  // Date (YYYY-MM-DD)
  DATE: /^\d{4}-\d{2}-\d{2}$/,
  
  // Time (HH:MM)
  TIME: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
};

/**
 * Password Requirements (OWASP A07:2021 - Identification and Authentication Failures)
 */
export const PASSWORD_REQUIREMENTS = {
  minLength: 12,
  maxLength: 128,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  preventCommonPasswords: true,
  preventUserInfo: true, // Don't allow username, email parts
};

/**
 * Session Configuration (OWASP A07:2021)
 */
export const SESSION_CONFIG = {
  // Session timeout in milliseconds (30 minutes)
  timeout: 30 * 60 * 1000,
  
  // Warn user before timeout (5 minutes before)
  warningTime: 5 * 60 * 1000,
  
  // Secure cookie settings
  cookieSettings: {
    secure: true, // HTTPS only
    httpOnly: true, // Not accessible via JavaScript
    sameSite: 'strict' as const, // CSRF protection
    maxAge: 30 * 60, // 30 minutes
  },
};

/**
 * Rate Limiting Configuration (OWASP A09:2021 - Security Logging and Monitoring Failures)
 */
export const RATE_LIMITS = {
  // Login attempts
  login: {
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000, // 15 minutes
    blockDuration: 30 * 60 * 1000, // 30 minutes
  },
  
  // API calls
  api: {
    maxAttempts: 100,
    windowMs: 60 * 1000, // 1 minute
  },
  
  // File uploads
  upload: {
    maxAttempts: 10,
    windowMs: 60 * 1000, // 1 minute
    maxFileSize: 10 * 1024 * 1024, // 10MB
  },
  
  // Export operations
  export: {
    maxAttempts: 20,
    windowMs: 60 * 1000, // 1 minute
  },
};

/**
 * File Upload Security (OWASP A04:2021 - Insecure Design)
 */
export const FILE_UPLOAD_CONFIG = {
  allowedMimeTypes: [
    'text/csv',
    'application/json',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ],
  
  allowedExtensions: ['.csv', '.json', '.xls', '.xlsx'],
  
  maxFileSize: 10 * 1024 * 1024, // 10MB
  
  scanForMalware: true, // In production, integrate virus scanning
};

/**
 * Data Classification (OWASP A02:2021 - Cryptographic Failures)
 */
export const DATA_CLASSIFICATION = {
  PUBLIC: 'public',
  INTERNAL: 'internal',
  CONFIDENTIAL: 'confidential',
  RESTRICTED: 'restricted',
};

/**
 * Sensitive Field Names for Masking
 */
export const SENSITIVE_FIELDS = [
  'password',
  'secret',
  'token',
  'apiKey',
  'ssn',
  'taxId',
  'creditCard',
  'cvv',
  'pin',
  'securityAnswer',
  'privateKey',
];

/**
 * Audit Log Categories (OWASP A09:2021)
 */
export const AUDIT_CATEGORIES = {
  AUTHENTICATION: 'authentication',
  AUTHORIZATION: 'authorization',
  DATA_ACCESS: 'data_access',
  DATA_MODIFICATION: 'data_modification',
  ADMIN_ACTION: 'admin_action',
  SECURITY_EVENT: 'security_event',
  SYSTEM_EVENT: 'system_event',
};

/**
 * Access Control Levels (OWASP A01:2021 - Broken Access Control)
 */
export const ACCESS_LEVELS = {
  VIEWER: 1,
  EDITOR: 2,
  HR_ADMIN: 3,
  FINANCE_CONTROLLER: 4,
  BU_OWNER: 5,
  ORG_ADMIN: 6,
  SYSTEM_ADMIN: 7,
};

/**
 * Security Event Types for Monitoring
 */
export const SECURITY_EVENTS = {
  FAILED_LOGIN: 'failed_login',
  SUCCESSFUL_LOGIN: 'successful_login',
  LOGOUT: 'logout',
  PASSWORD_CHANGE: 'password_change',
  PERMISSION_DENIED: 'permission_denied',
  SUSPICIOUS_ACTIVITY: 'suspicious_activity',
  DATA_EXPORT: 'data_export',
  DATA_IMPORT: 'data_import',
  BULK_OPERATION: 'bulk_operation',
  PRIVILEGED_ACTION: 'privileged_action',
};

/**
 * Apply security headers to the application
 * Note: In production, these should be set server-side
 */
export function applySecurityHeaders(): void {
  // In a real application, these would be set by the server
  // This is a demonstration of the headers that should be configured
  console.log('[SECURITY] Required Security Headers:', SECURITY_HEADERS);
}

/**
 * Initialize security monitoring
 */
export function initializeSecurityMonitoring(): void {
  // Set up global error handler for security events
  window.addEventListener('error', (event) => {
    console.error('[SECURITY] Global error:', {
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
    });
  });

  // Monitor for potential XSS attempts
  window.addEventListener('securitypolicyviolation', (event) => {
    console.warn('[SECURITY] CSP Violation:', {
      violatedDirective: event.violatedDirective,
      blockedURI: event.blockedURI,
      sourceFile: event.sourceFile,
    });
  });
}

/**
 * Check if user has required access level
 */
export function checkAccessLevel(userLevel: number, requiredLevel: number): boolean {
  return userLevel >= requiredLevel;
}

/**
 * Validate data against classification rules
 */
export function validateDataClassification(
  data: Record<string, any>,
  classification: string
): { isValid: boolean; violations: string[] } {
  const violations: string[] = [];

  // Check for sensitive data in public classification
  if (classification === DATA_CLASSIFICATION.PUBLIC) {
    SENSITIVE_FIELDS.forEach((field) => {
      if (data[field]) {
        violations.push(`Sensitive field '${field}' cannot be classified as public`);
      }
    });
  }

  return {
    isValid: violations.length === 0,
    violations,
  };
}
