import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { sanitizeInput } from '../lib/securityUtils';
import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

interface SecureInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSecureChange?: (value: string) => void;
  validatePattern?: RegExp;
  securityLevel?: 'low' | 'medium' | 'high';
}

interface SecureTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  onSecureChange?: (value: string) => void;
  validatePattern?: RegExp;
  securityLevel?: 'low' | 'medium' | 'high';
}

/**
 * Secure Input component with automatic sanitization (OWASP A03:2021 - Injection)
 * Implements input validation and XSS prevention
 */
export function SecureInput({
  onSecureChange,
  onChange,
  validatePattern,
  securityLevel = 'medium',
  ...props
}: SecureInputProps) {
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Apply security sanitization based on level
    if (securityLevel === 'high' || securityLevel === 'medium') {
      value = sanitizeInput(value);
    }

    // Validate against pattern if provided
    if (validatePattern && value && !validatePattern.test(value)) {
      setError('Invalid format');
    } else {
      setError(null);
    }

    // Call callbacks
    if (onChange) {
      e.target.value = value;
      onChange(e);
    }
    if (onSecureChange) {
      onSecureChange(value);
    }
  };

  return (
    <div className="relative">
      <Input
        {...props}
        onChange={handleChange}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={error ? 'border-red-500' : props.className}
      />
      {error && (
        <div 
          id={`${props.id}-error`}
          className="flex items-center gap-1 mt-1 text-xs text-red-600"
          role="alert"
        >
          <AlertCircle className="h-3 w-3" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Secure Textarea component with automatic sanitization
 */
export function SecureTextarea({
  onSecureChange,
  onChange,
  validatePattern,
  securityLevel = 'medium',
  ...props
}: SecureTextareaProps) {
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    let value = e.target.value;

    // Apply security sanitization based on level
    if (securityLevel === 'high' || securityLevel === 'medium') {
      value = sanitizeInput(value);
    }

    // Validate against pattern if provided
    if (validatePattern && value && !validatePattern.test(value)) {
      setError('Invalid format');
    } else {
      setError(null);
    }

    // Call callbacks
    if (onChange) {
      e.target.value = value;
      onChange(e);
    }
    if (onSecureChange) {
      onSecureChange(value);
    }
  };

  return (
    <div className="relative">
      <Textarea
        {...props}
        onChange={handleChange}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={error ? 'border-red-500' : props.className}
      />
      {error && (
        <div 
          id={`${props.id}-error`}
          className="flex items-center gap-1 mt-1 text-xs text-red-600"
          role="alert"
        >
          <AlertCircle className="h-3 w-3" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
