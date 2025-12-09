import React, { useState, useEffect, ChangeEvent } from 'react';
import { validateInput, sanitizeInput } from '../../utils/inputValidation';
import { AlertCircle, CheckCircle } from 'lucide-react';

type InputType = 'text' | 'number' | 'email' | 'password' | 'date' | 'tel' | 'url';

interface ValidatedInputProps {
  type: InputType;
  value: string | number;
  onChange: (value: string | number) => void;
  label?: string;
  placeholder?: string;
  required?: boolean;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  step?: string | number;
  className?: string;
  inputClassName?: string;
  errorClassName?: string;
  showValidation?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
}

const ValidatedInput: React.FC<ValidatedInputProps> = ({
  type,
  value,
  onChange,
  label,
  placeholder,
  required = false,
  min,
  max,
  minLength,
  maxLength,
  pattern,
  step,
  className = '',
  inputClassName = '',
  errorClassName = '',
  showValidation = true,
  disabled = false,
  id,
  name,
}) => {
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(true);
  const [isTouched, setIsTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Validate on mount and when dependencies change
  useEffect(() => {
    if (isTouched || (value !== undefined && value !== '')) {
      const validation = validateInput(
        String(value),
        type,
        {
          min,
          max,
          minLength,
          maxLength,
          pattern: pattern ? new RegExp(pattern) : undefined,
          required,
        }
      );
      
      setIsValid(validation.isValid);
      setError(validation.message);
    }
  }, [value, type, min, max, minLength, maxLength, pattern, required, isTouched]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;
    
    // Sanitize input based on type
    newValue = sanitizeInput(newValue, type) as string;
    
    // For number inputs, ensure we don't allow negative values if min is 0 or undefined
    if (type === 'number' && (min === undefined || min >= 0) && newValue.startsWith('-')) {
      newValue = newValue.substring(1);
    }
    
    onChange(newValue);
  };

  const handleBlur = () => {
    setIsTouched(true);
  };

  const getInputType = () => {
    if (type === 'password' && showPassword) return 'text';
    return type;
  };

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label 
          htmlFor={id} 
          className={`block text-sm font-medium mb-1 ${!isValid ? 'text-red-600' : 'text-gray-700'}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          id={id}
          name={name}
          type={getInputType()}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          minLength={minLength}
          maxLength={maxLength}
          step={step}
          pattern={pattern}
          disabled={disabled}
          className={`
            w-full p-3 border rounded-lg focus:ring-2 focus:outline-none transition-all
            ${!isValid && isTouched 
              ? 'border-red-500 focus:ring-red-200 bg-red-50' 
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'}
            ${inputClassName}
          `}
        />
        
        {/* Password visibility toggle */}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            tabIndex={-1}
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}
        
        {/* Validation status */}
        {showValidation && isTouched && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {isValid ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500" />
            )}
          </div>
        )}
      </div>
      
      {/* Error message */}
      {showValidation && !isValid && isTouched && error && (
        <p className={`mt-1 text-sm text-red-600 ${errorClassName}`}>
          {error}
        </p>
      )}
      
      {/* Help text for password */}
      {type === 'password' && minLength && (
        <p className="mt-1 text-xs text-gray-500">
          Must be at least {minLength} characters long
        </p>
      )}
    </div>
  );
};

export default ValidatedInput;
