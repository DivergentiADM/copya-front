import React, { CSSProperties, ElementType, ReactNode } from 'react';
import {cn} from '@/utils/classnames';

// Tipos para valores responsive
type ResponsiveProp<T> = T | { [key: string]: T };

// Tipos para las props
interface FlexProps {
  as?: ElementType;
  asChild?: boolean;
  display?: ResponsiveProp<'none' | 'inline-flex' | 'flex'>;
  direction?: ResponsiveProp<'row' | 'column' | 'row-reverse' | 'column-reverse'>;
  align?: ResponsiveProp<'start' | 'center' | 'end' | 'baseline' | 'stretch'>;
  justify?: ResponsiveProp<'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'>;
  wrap?: ResponsiveProp<'nowrap' | 'wrap' | 'wrap-reverse'>;
  gap?: ResponsiveProp<string | number>;
  gapX?: ResponsiveProp<string | number>;
  gapY?: ResponsiveProp<string | number>;
  
  // Layout props
  p?: ResponsiveProp<string | number>;
  px?: ResponsiveProp<string | number>;
  py?: ResponsiveProp<string | number>;
  pt?: ResponsiveProp<string | number>;
  pr?: ResponsiveProp<string | number>;
  pb?: ResponsiveProp<string | number>;
  pl?: ResponsiveProp<string | number>;
  width?: ResponsiveProp<string>;
  minWidth?: ResponsiveProp<string>;
  maxWidth?: ResponsiveProp<string>;
  height?: ResponsiveProp<string>;
  minHeight?: ResponsiveProp<string>;
  maxHeight?: ResponsiveProp<string>;
  position?: ResponsiveProp<string>;
  inset?: ResponsiveProp<string | number>;
  top?: ResponsiveProp<string | number>;
  right?: ResponsiveProp<string | number>;
  bottom?: ResponsiveProp<string | number>;
  left?: ResponsiveProp<string | number>;
  overflow?: ResponsiveProp<string>;
  overflowX?: ResponsiveProp<string>;
  overflowY?: ResponsiveProp<string>;
  
  // Flex/grid props
  flexBasis?: ResponsiveProp<string>;
  flexShrink?: ResponsiveProp<string | number>;
  flexGrow?: ResponsiveProp<string | number>;
  gridArea?: ResponsiveProp<string>;
  gridColumn?: ResponsiveProp<string>;
  gridColumnStart?: ResponsiveProp<string>;
  gridColumnEnd?: ResponsiveProp<string>;
  gridRow?: ResponsiveProp<string>;
  gridRowStart?: ResponsiveProp<string>;
  gridRowEnd?: ResponsiveProp<string>;
  
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const Flex: React.FC<FlexProps> = ({
  as: Component = 'div',
  asChild = false,
  children,
  className = '',
  style = {},
  
  // Flex props
  display = 'flex',
  direction = 'row',
  align = 'stretch',
  justify = 'start',
  wrap = 'nowrap',
  gap,
  gapX,
  gapY,
  
  // Layout props
  p,
  px,
  py,
  pt,
  pr,
  pb,
  pl,
  width,
  minWidth,
  maxWidth,
  height,
  minHeight,
  maxHeight,
  position,
  inset,
  top,
  right,
  bottom,
  left,
  overflow,
  overflowX,
  overflowY,
  
  // Flex/grid props
  flexBasis,
  flexShrink,
  flexGrow,
  gridArea,
  gridColumn,
  gridColumnStart,
  gridColumnEnd,
  gridRow,
  gridRowStart,
  gridRowEnd,
  
  ...props
}) => {
  // Función para generar clases responsive
  const generateResponsiveClasses = (prop: ResponsiveProp<any>, prefix: string, isFlexProperty: boolean = false) => {
    if (!prop) return '';
    
    // Para propiedades flex que tienen prefijos específicos en Tailwind
    const flexPrefixMap: Record<string, string> = {
      direction: 'flex-',
      align: 'items-',
      justify: 'justify-',
      wrap: 'flex-',
    };
    
    const actualPrefix = isFlexProperty ? flexPrefixMap[prefix] || prefix : prefix;

    if (typeof prop === 'object') {
      return Object.entries(prop).map(([breakpoint, value]) => {
        if (breakpoint === 'initial') {
          return `${actualPrefix}${value}`;
        }
        return `${breakpoint}:${actualPrefix}${value}`;
      }).join(' ');
    }
    
    return `${actualPrefix}${prop}`;
  };

  // Combina todas las clases usando classnames
  const classes = cn(
    'flex', // Clase base para flex
    className, // Clases pasadas por el usuario
    
    // Flex properties
    display !== 'flex' && generateResponsiveClasses(display, ''),
    direction && generateResponsiveClasses(direction, 'direction', true),
    align && generateResponsiveClasses(align, 'align', true),
    justify && generateResponsiveClasses(justify, 'justify', true),
    wrap && generateResponsiveClasses(wrap, 'wrap', true),
    gap && generateResponsiveClasses(gap, 'gap-'),
    gapX && generateResponsiveClasses(gapX, 'gap-x-'),
    gapY && generateResponsiveClasses(gapY, 'gap-y-'),
    
    // Layout properties
    p && generateResponsiveClasses(p, 'p-'),
    px && generateResponsiveClasses(px, 'px-'),
    py && generateResponsiveClasses(py, 'py-'),
    pt && generateResponsiveClasses(pt, 'pt-'),
    pr && generateResponsiveClasses(pr, 'pr-'),
    pb && generateResponsiveClasses(pb, 'pb-'),
    pl && generateResponsiveClasses(pl, 'pl-'),
    width && generateResponsiveClasses(width, 'w-'),
    minWidth && generateResponsiveClasses(minWidth, 'min-w-'),
    maxWidth && generateResponsiveClasses(maxWidth, 'max-w-'),
    height && generateResponsiveClasses(height, 'h-'),
    minHeight && generateResponsiveClasses(minHeight, 'min-h-'),
    maxHeight && generateResponsiveClasses(maxHeight, 'max-h-'),
    position && generateResponsiveClasses(position, ''),
    overflow && generateResponsiveClasses(overflow, 'overflow-'),
    overflowX && generateResponsiveClasses(overflowX, 'overflow-x-'),
    overflowY && generateResponsiveClasses(overflowY, 'overflow-y-'),
    
    // Flex/grid properties
    flexBasis && generateResponsiveClasses(flexBasis, 'basis-'),
    flexShrink && generateResponsiveClasses(flexShrink, 'shrink-'),
    flexGrow && generateResponsiveClasses(flexGrow, 'grow-'),
    gridArea && generateResponsiveClasses(gridArea, 'area-'),
    gridColumn && generateResponsiveClasses(gridColumn, 'col-'),
    gridColumnStart && generateResponsiveClasses(gridColumnStart, 'col-start-'),
    gridColumnEnd && generateResponsiveClasses(gridColumnEnd, 'col-end-'),
    gridRow && generateResponsiveClasses(gridRow, 'row-'),
    gridRowStart && generateResponsiveClasses(gridRowStart, 'row-start-'),
    gridRowEnd && generateResponsiveClasses(gridRowEnd, 'row-end-')
  );

  // Estilos en línea para propiedades complejas
  const inlineStyles: CSSProperties = {
    ...style,
    ...(inset && { inset: typeof inset === 'string' ? inset : `${inset}px` }),
    ...(top && { top: typeof top === 'string' ? top : `${top}px` }),
    ...(right && { right: typeof right === 'string' ? right : `${right}px` }),
    ...(bottom && { bottom: typeof bottom === 'string' ? bottom : `${bottom}px` }),
    ...(left && { left: typeof left === 'string' ? left : `${left}px` }),
  };

  // Si asChild es true, clonamos el primer hijo
  if (asChild && React.Children.count(children) === 1) {
    const child = React.Children.only(children) as React.ReactElement;
    return React.cloneElement(child, {
      className: cn(child.props.className, classes),
      style: { ...child.props.style, ...inlineStyles },
      ...props
    });
  }

  return (
    <Component 
      className={classes} 
      style={inlineStyles}
      {...props}
    >
      {children}
    </Component>
  );
};

export default {Flex};