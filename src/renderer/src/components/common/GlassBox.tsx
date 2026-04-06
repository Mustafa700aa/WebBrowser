import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassBoxProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const GlassBox: React.FC<GlassBoxProps> = ({ children, className, glow = false }) => {
  return (
    <div className={cn(
      "glass-panel relative overflow-hidden",
      glow && "after:absolute after:top-0 after:left-0 after:w-full after:height-full after:bg-nexus-glow after:opacity-50 after:pointer-events-none",
      className
    )}>
      {children}
    </div>
  );
};
