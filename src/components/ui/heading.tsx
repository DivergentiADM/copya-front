import React from 'react';

interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
  weight?: 'light' | 'regular' | 'medium' | 'bold';
  align?: 'left' | 'center' | 'right';
  className?: string;
  children: React.ReactNode;
}

export const Heading: React.FC<HeadingProps> = ({
  as: Comp = 'h2',
  size = '4',
  weight = 'bold',
  align = 'left',
  className = '',
  children,
  ...props
}) => {
  const sizeClasses = {
    '1': 'text-xs',
    '2': 'text-sm',
    '3': 'text-base',
    '4': 'text-lg',
    '5': 'text-xl',
    '6': 'text-2xl',
    '7': 'text-3xl',
    '8': 'text-4xl',
    '9': 'text-5xl',
  };

  const weightClasses = {
    light: 'font-light',
    regular: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
  };

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <Comp
      className={`${sizeClasses[size]} ${weightClasses[weight]} ${alignClasses[align]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
};

// Uso:
<Heading as="h3" size="5" weight="bold" align="center">
  Título Importante
</Heading>