'use client';

import React, { useEffect } from 'react';

/**
 * Full-page warm parchment atmosphere & delayed smooth wheel inertia controller (z-0).
 * Pairs with SectionHeritageBackdrop inside each section so landmarks align with the page flow.
 */
export default function SriLankaDistrictsBg() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let wheelRafId = 0;
    let wheelCurrentY = window.scrollY;
    let wheelTargetY = window.scrollY;
    let lastWheelTime = 0;

    const hasScrollableAncestor = (el: EventTarget | null): boolean => {
      let node = el instanceof HTMLElement ? el : null;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tickWheel = (now: number) => {
      const dt = lastWheelTime ? Math.min(0.05, (now - lastWheelTime) / 1000) : 1 / 60;
      lastWheelTime = now;

      const ease = 1 - Math.exp(-5.5 * dt);
      wheelCurrentY += (wheelTargetY - wheelCurrentY) * ease;

      if (Math.abs(wheelTargetY - wheelCurrentY) < 0.5) {
        wheelCurrentY = wheelTargetY;
        window.scrollTo({ top: wheelCurrentY, behavior: 'instant' });
        wheelRafId = 0;
        lastWheelTime = 0;
        return;
      }

      window.scrollTo({ top: wheelCurrentY, behavior: 'instant' });
      wheelRafId = window.requestAnimationFrame(tickWheel);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (hasScrollableAncestor(e.target)) return;

      e.preventDefault();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      if (!wheelRafId) {
        wheelCurrentY = window.scrollY;
        wheelTargetY = window.scrollY;
        lastWheelTime = 0;
      }

      wheelTargetY = Math.min(maxScroll, Math.max(0, wheelTargetY + e.deltaY));
      if (!wheelRafId) {
        wheelRafId = window.requestAnimationFrame(tickWheel);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      if (wheelRafId) window.cancelAnimationFrame(wheelRafId);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle warm parchment aging / edge mottling */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 25%, rgba(214, 195, 162, 0.25) 0%, transparent 55%), radial-gradient(ellipse at 80% 60%, rgba(205, 182, 145, 0.22) 0%, transparent 55%), radial-gradient(ellipse at 50% 90%, rgba(196, 170, 130, 0.25) 0%, transparent 60%)',
        }}
      />

      {/* Tactile old-paper fiber & grain texture */}
      <div
        className="absolute inset-0 opacity-[0.075] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0.25'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  );
}
