import React, { ChangeEvent } from 'react';

interface TextFieldProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const TextField: React.FC<TextFieldProps> = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange,
  className = ''
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full px-3 py-2 border border-gray-300 rounded-md 
                 focus:outline-none focus:ring-2 focus:ring-purple-500 
                 transition duration-150 ease-in-out ${className}`}
    />
  );
};

// Exporta como default
export default TextField;