import React from 'react';

interface TextProps {
  as?: 'p' | 'span' | 'div' | 'label';
  size?: '1' | '2' | '3' | '4';
  weight?: 'light' | 'regular' | 'medium' | 'bold';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'neutral';
  align?: 'left' | 'center' | 'right';
  className?: string;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  as: Comp = 'p',
  size = '2',
  weight = 'regular',
  color = 'neutral',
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
  };

  const weightClasses = {
    light: 'font-light',
    regular: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
  };

  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    success: 'text-success-600',
    error: 'text-error-600',
    warning: 'text-warning-600',
    neutral: 'text-neutral-700',
  };

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <Comp
      className={`${sizeClasses[size]} ${weightClasses[weight]} ${colorClasses[color]} ${alignClasses[align]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
};

// Uso:
<Text size="3" color="primary" weight="medium">
  Este es un texto descriptivo importante
</Text>