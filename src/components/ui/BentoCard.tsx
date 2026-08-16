import React, { useRef, useState } from 'react';
import { cn } from '../../lib/utils';

export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  badge?: string;
  badgeColor?: 'emerald' | 'amber' | 'blue' | 'indigo' | 'rose';
  spotlightColor?: string;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  title,
  description,
  header,
  icon,
  badge,
  badgeColor = 'emerald',
  spotlightColor = 'rgba(16, 185, 129, 0.15)',
  className,
  children,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  const badgeColorMap = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/80 to-slate-950/90 p-6 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(16,185,129,0.15)] hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {/* Dynamic Cursor Spotlight Highlight */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />

      {/* Header Visual Slot */}
      {header && <div className="mb-4 overflow-hidden rounded-xl">{header}</div>}

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          {/* Top Bar: Icon + Badge */}
          {(icon || badge) && (
            <div className="flex items-center justify-between gap-2 mb-3">
              {icon && (
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all duration-300 shadow-inner">
                  {icon}
                </div>
              )}
              {badge && (
                <span
                  className={cn(
                    'text-[11px] font-semibold px-2.5 py-1 rounded-full border tracking-wide uppercase',
                    badgeColorMap[badgeColor]
                  )}
                >
                  {badge}
                </span>
              )}
            </div>
          )}

          {/* Title & Description */}
          {title && (
            <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors duration-200">
              {title}
            </h3>
          )}
          {description && (
            <p className="mt-1.5 text-sm text-slate-400 line-clamp-3 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Custom Body / Content */}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
};
