import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'explore' | 'link';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setEnabled(media.matches);
    const listener = (e: MediaQueryListEvent) => setEnabled(e.matches);
    media.addEventListener('change', listener);

    if (media.matches) {
      document.documentElement.classList.add('has-custom-cursor');
    } else {
      document.documentElement.classList.remove('has-custom-cursor');
    }

    return () => {
      media.removeEventListener('change', listener);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    const el = cursorRef.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="explore"]')) {
        setMode('explore');
      } else if (target.closest('a, button, input, select, textarea, [data-cursor="link"]')) {
        setMode('link');
      } else {
        setMode('default');
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[120] pointer-events-none flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${
        mode === 'explore'
          ? 'w-[148px] h-[42px] bg-[#1A1816]/60 border border-[#B5945B]/65 backdrop-blur-md'
          : mode === 'link'
            ? 'w-[34px] h-[34px] bg-transparent border border-[#B5945B]'
            : 'w-[12px] h-[12px] bg-[#B5945B] border border-transparent'
      }`}
    >
      <span
        ref={labelRef}
        className={`micro-label text-[10px] tracking-[0.2em] text-[#F4F1EA] whitespace-nowrap transition-opacity duration-200 ${
          mode === 'explore' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Explore Villa
      </span>
    </div>
  );
};
