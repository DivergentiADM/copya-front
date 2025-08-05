import React from 'react';

interface BoxProps {
  as?: React.ElementType;
  padding?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
  margin?: '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
  bg?: 'white' | 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'error';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  border?: boolean;
  borderColor?: string;
  className?: string;
  children?: React.ReactNode;
}

export const Box: React.FC<BoxProps> = ({
  as: Comp = 'div',
  padding = '0',
  margin = '0',
  bg = 'white',
  rounded = 'md',
  shadow = 'none',
  border = false,
  borderColor = 'border-neutral-200',
  className = '',
  children,
  ...props
}) => {
  const bgClasses = {
    white: 'bg-white',
    primary: 'bg-primary-50',
    secondary: 'bg-secondary-50',
    neutral: 'bg-neutral-50',
    success: 'bg-success-50',
    warning: 'bg-warning-50',
    error: 'bg-error-50',
  };

  const paddingClasses = `p-${padding}`;
  const marginClasses = `m-${margin}`;
  const roundedClasses = `rounded-${rounded}`;
  const shadowClasses = shadow !== 'none' ? `shadow-${shadow}` : '';
  const borderClasses = border ? `border ${borderColor}` : '';

  return (
    <Comp
      className={`${paddingClasses} ${marginClasses} ${bgClasses[bg]} ${roundedClasses} ${shadowClasses} ${borderClasses} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
};

// Uso:
<Box 
  padding="4" 
  margin="2" 
  bg="primary" 
  rounded="lg" 
  shadow="md" 
  border
>
  Contenido dentro de un Box
</Box>