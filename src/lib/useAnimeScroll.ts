import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';

/**
 * Hook to animate elements using Anime.js when they enter the viewport
 */
export function useAnimeInView<T extends HTMLElement = HTMLDivElement>(options?: {
  delay?: number;
  duration?: number;
  translateY?: number | number[];
  scale?: number | number[];
  opacity?: number | number[];
  ease?: string;
  staggerDelay?: number;
  stagger?: number;
}) {
  const ref = useRef<T>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const staggerVal = options?.stagger ?? options?.staggerDelay;
          const targets = el.children.length > 0 && staggerVal ? Array.from(el.children) : el;

          try {
            animate(targets as any, {
              translateY: options?.translateY ?? [30, 0],
              scale: options?.scale ?? [0.95, 1],
              opacity: options?.opacity ?? [0, 1],
              duration: options?.duration ?? 800,
              delay: staggerVal ? stagger(staggerVal, { start: options?.delay ?? 100 }) : options?.delay ?? 100,
              ease: options?.ease ?? 'outElastic(1, .8)',
            });
          } catch (e) {
            // Fallback gracefully
          }

          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [hasAnimated, options]);

  return ref;
}

/**
 * Hook to animate numbers up when scrolled into view
 */
export function useAnimeCount(
  endValue: number,
  options?: { duration?: number; prefix?: string; suffix?: string; decimals?: number }
) {
  const ref = useRef<HTMLSpanElement>(null);
  const [hasRun, setHasRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasRun) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun) {
          setHasRun(true);
          const obj = { val: 0 };
          try {
            animate(obj, {
              val: endValue,
              duration: options?.duration ?? 1800,
              ease: 'outExpo',
              onUpdate: () => {
                if (el) {
                  const formatted = options?.decimals 
                    ? obj.val.toFixed(options.decimals) 
                    : Math.round(obj.val).toLocaleString();
                  el.innerText = `${options?.prefix ?? ''}${formatted}${options?.suffix ?? ''}`;
                }
              },
            });
          } catch (e) {
            if (el) {
              const formatted = options?.decimals 
                ? endValue.toFixed(options.decimals) 
                : Math.round(endValue).toLocaleString();
              el.innerText = `${options?.prefix ?? ''}${formatted}${options?.suffix ?? ''}`;
            }
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [endValue, hasRun, options]);

  return ref;
}

/**
 * Hook to track scroll progress (0 to 100%)
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (totalScroll / windowHeight) * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return progress;
}
