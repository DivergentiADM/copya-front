// components/ui/textfield.tsx
import React, { ChangeEvent, forwardRef } from 'react';

interface TextFieldRootProps {
  children: React.ReactNode;
  className?: string;
}

export const TextFieldRoot: React.FC<TextFieldRootProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  );
};

interface TextFieldInputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export const TextFieldInput = forwardRef<HTMLInputElement, TextFieldInputProps>(
  ({ 
    type = 'text', 
    placeholder, 
    value, 
    onChange,
    className = ''
  }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 border border-border-light rounded-md 
                   focus:outline-none focus:ring-2 focus:ring-primary-500 
                   transition duration-150 ease-in-out ${className}`}
      />
    );
  }
);

// Objeto compuesto que incluye Root e Input
const TextField = {
  Root: TextFieldRoot,
  Input: TextFieldInput,
};

export default TextField;