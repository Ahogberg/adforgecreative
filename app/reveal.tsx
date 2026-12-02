'use client';

import { useEffect, useRef } from 'react';

// Content is visible by default. Only when motion is allowed and the block starts
// below the fold do we hold it back and let it settle in as it scrolls into view.
export function Reveal({ children, className = '', as: Tag = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.classList.add('reveal-pending');
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          el.classList.remove('reveal-pending');
          el.classList.add('reveal-in');
          io.disconnect();
        }
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as React.RefObject<never>} className={`reveal ${className}`}>{children}</Tag>;
}
