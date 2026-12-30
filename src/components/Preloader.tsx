import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
      )
        .to(
          progress,
          {
            value: 100,
            duration: 1.35,
            ease: 'power2.inOut',
            onUpdate: () => setPercent(Math.round(progress.value)),
          },
          '-=0.25'
        )
        .to(
          lineRef.current,
          {
            scaleX: 1,
            duration: 1.35,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(contentRef.current, {
          opacity: 0,
          y: -14,
          duration: 0.45,
          ease: 'power3.in',
        })
        .to(
          lineRef.current,
          {
            opacity: 0,
            duration: 0.25,
            ease: 'power2.out',
          },
          '-=0.2'
        )
        .to(
          topCurtainRef.current,
          {
            yPercent: -100,
            duration: 0.95,
            ease: 'power4.inOut',
          },
          '-=0.05'
        )
        .to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.95,
            ease: 'power4.inOut',
          },
          '<'
        );
    },
    { scope: containerRef }
  );

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden"
    >
      {/* Top Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#1A1816] will-change-transform"
      />
      {/* Bottom Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#1A1816] will-change-transform"
      />

      {/* Centered Editorial Content */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-[#F4F1EA] z-10 pointer-events-none"
      >
        <p className="micro-label text-[#B5945B] mb-5 tracking-[0.28em]">
          Private Coastal Collection
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-light tracking-[0.14em] uppercase">
          Aurelia Estates
        </h2>
        <div className="mt-10 flex items-center gap-6 micro-label text-[#B9B1A5]">
          <span>36.4182° N</span>
          <span className="w-8 h-[1px] bg-[#35302B]" />
          <span className="tabular-nums text-[#F4F1EA] w-8 text-center">
            {String(percent).padStart(2, '0')}
          </span>
          <span className="w-8 h-[1px] bg-[#35302B]" />
          <span>25.4326° E</span>
        </div>
      </div>

      {/* Horizontal Center Brass Progress Line that marks the vertical split */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 px-8 sm:px-20 pointer-events-none">
        <div className="relative h-[1px] w-full bg-[#F4F1EA]/10">
          <div
            ref={lineRef}
            className="absolute inset-0 h-[1px] bg-[#B5945B] origin-center scale-x-0 will-change-transform"
          />
        </div>
      </div>
    </div>
  );
};
