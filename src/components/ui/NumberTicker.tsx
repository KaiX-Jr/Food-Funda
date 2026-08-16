import React from 'react';
import { useAnimeCount } from '../../lib/useAnimeScroll';
import { cn } from '../../lib/utils';

export interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export const NumberTicker: React.FC<NumberTickerProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1800,
  className,
}) => {
  const ref = useAnimeCount(value, { prefix, suffix, decimals, duration });

  return (
    <span
      ref={ref}
      className={cn('inline-block tabular-nums font-bold tracking-tight', className)}
    >
      {prefix}0{suffix}
    </span>
  );
};
