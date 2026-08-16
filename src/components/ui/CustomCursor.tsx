import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [trailingPosition, setTrailingPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  const reqRef = useRef<number | null>(null);
  const currentPos = useRef({ x: -100, y: -100 });
  const targetPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Check if touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering over clickable or interactive element
      const target = e.target as HTMLElement | null;
        const interactiveEl = target.closest('button, a, input, textarea, select, [role="button"], [data-cursor-hover], .interactive-item');
        if (interactiveEl) {
          setIsHovered(true);
          const customText = interactiveEl.getAttribute('data-cursor-text');
          setHoverText(customText);
        } else {
          setIsHovered(false);
          setHoverText(null);
        }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth trailing physics
    const animate = () => {
      const ease = 0.18;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;
      setTrailingPosition({ x: currentPos.current.x, y: currentPos.current.y });
      reqRef.current = requestAnimationFrame(animate);
    };
    reqRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Smooth Trailing Ring with Glow */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-all duration-200 ease-out flex items-center justify-center ${
          isHovered
            ? 'w-10 h-10 bg-emerald-500/10 border border-emerald-400/70 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
            : isClicked
            ? 'w-5 h-5 bg-emerald-400/20 border border-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
            : 'w-6 h-6 border border-emerald-400/40'
        }`}
        style={{
          transform: `translate(${trailingPosition.x}px, ${trailingPosition.y}px) translate(-50%, -50%) scale(${
            isClicked ? 0.8 : isHovered ? 1.1 : 1
          })`,
        }}
      >
        {hoverText && (
          <span className="text-[9px] font-bold tracking-widest uppercase text-emerald-300 select-none animate-pulse">
            {hoverText}
          </span>
        )}
      </div>

      {/* Inner Precision Laser Dot */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[10000] rounded-full transition-transform duration-75 ease-out ${
          isHovered
            ? 'w-2 h-2 bg-emerald-300 shadow-[0_0_8px_#34d399]'
            : isClicked
            ? 'w-3 h-3 bg-emerald-200 shadow-[0_0_10px_#6ee7b7]'
            : 'w-1.5 h-1.5 bg-emerald-400 shadow-[0_0_6px_#10b981]'
        }`}
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) translate(-50%, -50%)`,
        }}
      />
    </>
  );
};
