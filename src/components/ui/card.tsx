import * as React from "react";
import * as Slot from "@radix-ui/react-slot";

// Tipos para las props
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  asChild?: boolean;
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

// Componente principal Card
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot.Slot : "div";
    return (
      <Comp
        ref={ref}
        className={`rounded-xl border bg-white shadow-sm transition-all hover:shadow-md dark:bg-gray-800 ${className}`}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

// Componente CardHeader
const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={`flex flex-col space-y-1.5 p-6 ${className}`}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

// Componente CardTitle
const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot.Slot : "h3";
    return (
      <Comp
        ref={ref}
        className={`text-xl font-semibold leading-none tracking-tight text-gray-900 dark:text-white ${className}`}
        {...props}
      />
    );
  }
);
CardTitle.displayName = "CardTitle";

// Componente CardContent
const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={`p-6 pt-0 text-gray-700 dark:text-gray-300 ${className}`}
      {...props}
    />
  )
);
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent };