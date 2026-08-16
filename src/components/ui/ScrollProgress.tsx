import React from 'react';
import { useScrollProgress } from '../../lib/useAnimeScroll';
import { cn } from '../../lib/utils';

export interface ScrollProgressProps {
  className?: string;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({ className }) => {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[100] pointer-events-none bg-transparent">
      <div
        className={cn(
          'h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 shadow-[0_0_12px_rgba(16,185,129,0.8)] transition-all duration-75 ease-out',
          className
        )}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
