'use client';

import React, { useEffect, useRef, useState } from 'react';

export type HeritageSection =
  | 'hero'
  | 'story'
  | 'founders'
  | 'testimonials'
  | 'newsletter'
  | 'faq'
  | 'footer';

interface SectionHeritageBackdropProps {
  /** Which home page section this backdrop sits inside. */
  section?: HeritageSection;
  /** Legacy prop kept optional for backwards compatibility. */
  position?: string;
  /** 'light' renders sepia ink on warm parchment; 'dark' renders antique gold on deep maroon/espresso. */
  variant?: 'light' | 'dark';
  opacityClass?: string;
}

const FALLBACK_OFFSET: Record<HeritageSection, string> = {
  hero: '0%',
  story: '-15%',
  founders: '-27%',
  testimonials: '-53%',
  newsletter: '-70%',
  faq: '-80%',
  footer: '-92%',
};

/**
 * Renders `/assets/ceylon-heritage.svg` stretched across 100% of the site's width
 * and 100% of the site's total height, seamlessly aligned across every section
 * in antique gold on dark sections and sepia ink on light sections.
 */
export default function SectionHeritageBackdrop({
  section = 'hero',
  variant = 'light',
  opacityClass,
}: SectionHeritageBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const updateMetrics = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const height = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      setMetrics((prev) =>
        prev && Math.abs(prev.top - top) < 1 && Math.abs(prev.height - height) < 1
          ? prev
          : { top, height }
      );
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);

    const observer = new ResizeObserver(updateMetrics);
    observer.observe(document.body);

    return () => {
      window.removeEventListener('resize', updateMetrics);
      observer.disconnect();
    };
  }, []);

  const isDark = variant === 'dark';
  const resolvedOpacity =
    opacityClass ?? (isDark ? 'opacity-[0.34]' : 'opacity-[0.30]');

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-0 overflow-hidden ${resolvedOpacity}`}
    >
      <div
        className="absolute left-0 w-full"
        style={
          metrics
            ? {
                top: `${-metrics.top}px`,
                height: `${metrics.height}px`,
                backgroundColor: isDark ? '#d8aa63' : '#6f553b',
                maskImage: "url('/assets/ceylon-heritage.svg')",
                WebkitMaskImage: "url('/assets/ceylon-heritage.svg')",
                maskSize: '100% 100%',
                WebkitMaskSize: '100% 100%',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
              }
            : {
                top: 0,
                height: '600%',
                transform: `translateY(${FALLBACK_OFFSET[section]})`,
                backgroundColor: isDark ? '#d8aa63' : '#6f553b',
                maskImage: "url('/assets/ceylon-heritage.svg')",
                WebkitMaskImage: "url('/assets/ceylon-heritage.svg')",
                maskSize: '100% 100%',
                WebkitMaskSize: '100% 100%',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
              }
        }
      />
    </div>
  );
}
