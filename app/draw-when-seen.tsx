'use client';

import { useEffect, useRef } from 'react';

// The kept line is underlined at rest. When motion is allowed and the card starts
// below the fold, the underline is drawn once as it scrolls into view.
export function DrawWhenSeen({ children, className = '', as: Tag = 'div', ...rest }: { children: React.ReactNode; className?: string; as?: 'div' | 'article' } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    // Already on screen at load: keep the underline at rest, as Reveal does.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          el.classList.add('is-drawing');
          io.disconnect();
        }
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as React.RefObject<never>} className={className} {...rest}>{children}</Tag>;
}
