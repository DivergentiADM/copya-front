import React from 'react';
import { cn } from '@/lib/utils';

interface BoxProps {
  as?: React.ElementType;
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  margin?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  bg?: 'surface-50' | 'surface-100' | 'surface-200' | 'primary-50' | 'secondary-50' | 'neutral-50' | 'success-50' | 'warning-50' | 'error-50' | 'white';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  border?: boolean;
  borderColor?: 'border-light' | 'border' | 'border-dark';
  className?: string;
  children?: React.ReactNode;
}

const paddingMap = {
  none: '',
  xs: 'p-2',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
  xl: 'p-8',
  '2xl': 'p-12',
};

const marginMap = {
  none: '',
  xs: 'm-2',
  sm: 'm-3',
  md: 'm-4',
  lg: 'm-6',
  xl: 'm-8',
  '2xl': 'm-12',
};

const roundedMap = {
  none: '',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  full: 'rounded-full',
};

const shadowMap = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
};

const borderColorMap = {
  'border-light': 'border-border-light',
  'border': 'border',
  'border-dark': 'border-border-dark',
};

export const Box: React.FC<BoxProps> = ({
  as: Comp = 'div',
  padding = 'none',
  margin = 'none',
  bg = 'surface-50',
  rounded = 'md',
  shadow = 'none',
  border = false,
  borderColor = 'border-light',
  className = '',
  children,
  ...props
}) => {
  const classes = cn(
    paddingMap[padding],
    marginMap[margin],
    bg,
    roundedMap[rounded],
    shadowMap[shadow],
    border && borderColorMap[borderColor],
    className
  );

  return (
    <Comp className={classes} {...props}>
      {children}
    </Comp>
  );
};

