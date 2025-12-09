/**
 * Validates input based on type and constraints
 * @param value - The input value to validate
 * @param type - The input type ('text', 'number', 'email', 'password', 'date', 'tel', 'url')
 * @param options - Additional validation options
 * @returns Object containing { isValid: boolean, message: string }
 */
export const validateInput = (
  value: string,
  type: string,
  options: {
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    required?: boolean;
  } = {}
): { isValid: boolean; message: string } => {
  const { min, max, minLength, maxLength, pattern, required = true } = options;
  
  // Handle empty values
  if (required && (!value || value.trim() === '')) {
    return { isValid: false, message: 'This field is required' };
  }

  // Skip further validation if value is empty and not required
  if (!value || value.trim() === '') {
    return { isValid: true, message: '' };
  }

  // Type-specific validation
  switch (type) {
    case 'number': {
      const numValue = parseFloat(value);
      if (isNaN(numValue)) {
        return { isValid: false, message: 'Please enter a valid number' };
      }
      if (min !== undefined && numValue < min) {
        return { isValid: false, message: `Value must be at least ${min}` };
      }
      if (max !== undefined && numValue > max) {
        return { isValid: false, message: `Value must be at most ${max}` };
      }
      break;
    }

    case 'email': {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return { isValid: false, message: 'Please enter a valid email address' };
      }
      break;
    }

    case 'url': {
      try {
        new URL(value);
      } catch {
        return { isValid: false, message: 'Please enter a valid URL' };
      }
      break;
    }

    case 'tel': {
      const phoneRegex = /^[0-9\-\+\(\)\s]{10,15}$/;
      if (!phoneRegex.test(value)) {
        return { isValid: false, message: 'Please enter a valid phone number' };
      }
      break;
    }

    case 'date': {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        return { isValid: false, message: 'Please enter a valid date' };
      }
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date < today) {
        return { isValid: false, message: 'Date cannot be in the past' };
      }
      break;
    }
  }

  // Length validations
  if (minLength !== undefined && value.length < minLength) {
    return { 
      isValid: false, 
      message: `Must be at least ${minLength} characters long` 
    };
  }

  if (maxLength !== undefined && value.length > maxLength) {
    return { 
      isValid: false, 
      message: `Must be at most ${maxLength} characters long` 
    };
  }

  // Pattern validation
  if (pattern && !pattern.test(value)) {
    return { 
      isValid: false, 
      message: 'Invalid format' 
    };
  }

  return { isValid: true, message: '' };
};

/**
 * Sanitizes input based on type
 * @param value - The input value to sanitize
 * @param type - The input type
 * @returns Sanitized value
 */
export const sanitizeInput = (value: string, type: string): string | number => {
  if (!value) return '';
  
  switch (type) {
    case 'number':
      // Remove any non-digit characters except decimal point and minus
      const numValue = value.replace(/[^0-9.-]/g, '');
      return numValue === '' ? '' : parseFloat(numValue);
      
    case 'email':
      // Remove any characters that are not allowed in email
      return value.trim().toLowerCase();
      
    case 'tel':
      // Remove any non-digit characters except +, -, (, ), and space
      return value.replace(/[^0-9+\-()\s]/g, '');
      
    case 'url':
      // Basic URL sanitization
      return value.trim();
      
    default:
      return value.trim();
  }
};
