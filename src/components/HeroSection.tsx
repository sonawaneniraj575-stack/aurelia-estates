import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onExplore }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLImageElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  // Scroll-driven image scale down from 1.15 -> 1.0 & subtle parallax depth
  useGSAP(
    () => {
      if (!sectionRef.current || !mediaRef.current) return;

      gsap.fromTo(
        mediaRef.current,
        { scale: 1.15, yPercent: 0 },
        {
          scale: 1.0,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      if (veilRef.current) {
        gsap.to(veilRef.current, {
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  // Staggered line-by-line text reveal once preloader completes
  useGSAP(
    () => {
      if (!ready || !linesRef.current) return;

      const lines = linesRef.current.querySelectorAll('.hero-line-inner');
      const tl = gsap.timeline();

      tl.fromTo(
        lines,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
        }
      ).fromTo(
        metaRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
        },
        '-=0.55'
      );
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] h-[100svh] bg-[#1A1816] text-[#F4F1EA] overflow-hidden flex flex-col justify-end"
    >
      {/* Masked Architectural Hero Image Container */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={mediaRef}
          src="/images/hero-villa.jpg"
          alt="Aurelia Estates cantilevered travertine cliffside villa at golden dusk"
          className="w-full h-full object-cover object-[center_46%] scale-[1.15] will-change-transform"
        />
        {/* Subtle Editorial Scrims for High Typography Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/80 via-[#1A1816]/25 to-[#1A1816]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1816]/55 via-transparent to-transparent" />
        <div ref={veilRef} className="absolute inset-0 bg-[#1A1816] opacity-0 pointer-events-none" />
      </div>

      {/* Editorial Corner Datum Marks */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 pb-10 md:pb-14 pt-28 flex flex-col justify-between">
        {/* Eyebrow */}
        <div ref={linesRef} className="max-w-[1400px]">
          <div className="overflow-hidden mb-5 md:mb-7">
            <div className="hero-line-inner opacity-0 flex items-center gap-4">
              <span className="w-10 h-[1px] bg-[#B5945B]" />
              <span className="micro-label text-[#B5945B] tracking-[0.22em]">
                Monograph IV · Private Cliffside Residences
              </span>
            </div>
          </div>

          {/* Massive Staggered Display Headline */}
          <h1 className="hero-display text-[#F4F1EA]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line-inner opacity-0 block">Carved from</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line-inner opacity-0 block italic font-light text-[#F4F1EA]">
                Silence <span className="text-[#B5945B] not-italic font-light">&amp;</span> Stone.
              </span>
            </span>
          </h1>
        </div>

        {/* Hairline Bottom Metadata Bar */}
        <div
          ref={metaRef}
          className="opacity-0 mt-10 md:mt-14 pt-6 border-t border-[#F4F1EA]/20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-4">
            <div>
              <p className="micro-label text-[10px] text-[#F4F1EA]/55 mb-1">Coordinates</p>
              <p className="text-xs tracking-[0.06em] text-[#F4F1EA]/90 font-light">
                36.4182° N · 25.4326° E
              </p>
            </div>
            <div>
              <p className="micro-label text-[10px] text-[#F4F1EA]/55 mb-1">Elevation</p>
              <p className="text-xs tracking-[0.06em] text-[#F4F1EA]/90 font-light">
                96 — 192 M Above Sea
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="micro-label text-[10px] text-[#F4F1EA]/55 mb-1">Allocation</p>
              <p className="text-xs tracking-[0.06em] text-[#F4F1EA]/90 font-light">
                Four Private Headlands
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex items-center gap-4 text-left micro-label text-[#F4F1EA] hover:text-[#B5945B] transition-colors self-start md:self-auto"
          >
            <span>Explore The Collection</span>
            <span className="w-10 h-10 border border-[#F4F1EA]/30 group-hover:border-[#B5945B] flex items-center justify-center transition-colors duration-300">
              <ArrowDownRight
                size={15}
                strokeWidth={1.25}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
