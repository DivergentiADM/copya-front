import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils"; 
// Definición de tipos
type AvatarSize = "sm" | "md" | "lg" | "xl";
type AvatarShape = "circle" | "square";

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback: React.ReactNode;
  size?: AvatarSize;
  shape?: AvatarShape;
  className?: string;
  style?: React.CSSProperties;
}

const Avatar = ({
  src,
  alt = "Avatar",
  fallback,
  size = "md",
  shape = "circle",
  className,
  style,
}: AvatarProps) => {
  // Mapeo de tamaños
  const sizeClasses: Record<AvatarSize, string> = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  // Mapeo de formas
  const shapeClasses: Record<AvatarShape, string> = {
    circle: "rounded-full",
    square: "rounded-md",
  };

  return (
    <AvatarPrimitive.Root
      className={cn(
        "inline-flex items-center justify-center overflow-hidden bg-gray-100",
        sizeClasses[size],
        shapeClasses[shape],
        className
      )}
      style={style}
    >
      <AvatarPrimitive.Image
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
      />
      <AvatarPrimitive.Fallback
        className={cn(
          "w-full h-full flex items-center justify-center text-gray-800",
          {
            "text-sm": size === "sm",
            "text-base": size === "md",
            "text-lg": size === "lg",
            "text-xl": size === "xl",
          }
        )}
      >
        {fallback}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
};

export default Avatar;