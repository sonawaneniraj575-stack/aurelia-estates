import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { MATERIALS } from '../data/villas';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const DarkSanctuarySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const suiteImgRef = useRef<HTMLImageElement>(null);
  const detailImgRef = useRef<HTMLImageElement>(null);
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS[0].id);

  const selected = MATERIALS.find((m) => m.id === activeMaterial) ?? MATERIALS[0];

  useGSAP(
    () => {
      if (suiteImgRef.current) {
        gsap.fromTo(
          suiteImgRef.current,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: suiteImgRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (detailImgRef.current) {
        gsap.fromTo(
          detailImgRef.current,
          { scale: 1.1, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: detailImgRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      const items = sectionRef.current?.querySelectorAll('.dark-reveal');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="materiality"
      ref={sectionRef}
      className="relative bg-[#1A1816] text-[#F4F1EA] pt-[130px] pb-[140px] lg:pt-[180px] lg:pb-[190px]"
    >
      <div className="w-full px-6 md:px-12 lg:px-16">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#342F2A]">
          <div className="lg:col-span-3 dark-reveal">
            <p className="micro-label text-[#B5945B] mb-2">03 · Materiality</p>
            <p className="micro-label text-[10px] text-[#B9B1A5]">Tactile Permanence</p>
          </div>
          <div className="lg:col-span-9 dark-reveal">
            <h2 className="section-display text-[#F4F1EA] max-w-[18ch]">
              Four honest materials{' '}
              <span className="italic font-light text-[#B5945B]">chosen to age with salt air.</span>
            </h2>
          </div>
        </div>

        {/* Asymmetric Sanctuary Photography Pair */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-16 lg:pt-24 items-start">
          {/* Primary Suite Wide Frame */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#221F1C]">
              <img
                ref={suiteImgRef}
                src="/images/primary-suite.jpg"
                alt="Primary bedroom suite carved into honed travertine facing misty coastal cliffs"
                className="w-full h-full object-cover will-change-transform"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 micro-label text-[10px] text-[#B9B1A5]">
              <span>Fig. 02 — Dawn Primary Sanctuary · Horizon Suite</span>
              <span>Unbleached Belgian Linen &amp; Alabaster Lighting</span>
            </div>
          </div>

          {/* Vertical Material Detail Study (offset downward on desktop) */}
          <div className="lg:col-span-4 lg:mt-20">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#221F1C]">
              <img
                ref={detailImgRef}
                src="/images/material-study.jpg"
                alt="Roman travertine corridor with brushed champagne brass pivot handle and smoked oak"
                className="w-full h-full object-cover will-change-transform"
              />
            </div>
            <div className="mt-4 flex items-center justify-between micro-label text-[10px] text-[#B9B1A5]">
              <span>Fig. 03 — Joinery Detail</span>
              <span>Brass / Oak / Stone</span>
            </div>
          </div>
        </div>

        {/* Interactive Material Ledger */}
        <div className="mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 border-t border-[#342F2A]">
          <div className="lg:col-span-7 border-t border-[#342F2A]">
            {MATERIALS.map((mat) => {
              const isActive = mat.id === activeMaterial;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setActiveMaterial(mat.id)}
                  onMouseEnter={() => setActiveMaterial(mat.id)}
                  className={`w-full py-7 border-b border-[#342F2A] flex items-center justify-between text-left transition-colors duration-300 group ${
                    isActive ? 'text-[#F4F1EA]' : 'text-[#B9B1A5]/70 hover:text-[#F4F1EA]'
                  }`}
                >
                  <div className="flex items-baseline gap-6 sm:gap-10">
                    <span
                      className={`micro-label text-[10px] transition-colors ${
                        isActive ? 'text-[#B5945B]' : 'text-[#B9B1A5]/50'
                      }`}
                    >
                      {mat.index}
                    </span>
                    <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight">
                      {mat.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="hidden sm:inline micro-label text-[10px] text-[#B9B1A5]">
                      {mat.origin.split(',')[0]}
                    </span>
                    <span
                      className={`w-6 h-6 border transition-all duration-300 ${
                        isActive ? 'border-[#B5945B] scale-110' : 'border-[#342F2A]'
                      }`}
                      style={{ backgroundColor: mat.swatchHex }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Material Dossier */}
          <div className="lg:col-span-5 flex flex-col justify-between lg:pl-8 lg:border-l border-[#342F2A] min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-12 h-12 border border-[#F4F1EA]/15 shrink-0"
                    style={{ backgroundColor: selected.swatchHex }}
                  />
                  <div>
                    <p className="micro-label text-[10px] text-[#B5945B]">Material Specification</p>
                    <h3 className="font-display text-3xl font-light text-[#F4F1EA]">
                      {selected.name}
                    </h3>
                  </div>
                </div>

                <p className="text-[15px] leading-[1.8] text-[#B9B1A5] font-light max-w-[44ch]">
                  {selected.note}
                </p>

                <div className="border-t border-[#342F2A]">
                  <div className="grid grid-cols-12 py-3 border-b border-[#342F2A] gap-4">
                    <span className="col-span-4 micro-label text-[10px] text-[#B9B1A5]/70">
                      Origin
                    </span>
                    <span className="col-span-8 text-xs text-[#F4F1EA] font-light">
                      {selected.origin}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 py-3 border-b border-[#342F2A] gap-4">
                    <span className="col-span-4 micro-label text-[10px] text-[#B9B1A5]/70">
                      Finish
                    </span>
                    <span className="col-span-8 text-xs text-[#F4F1EA] font-light">
                      {selected.finish}
                    </span>
                  </div>
                  <div className="grid grid-cols-12 py-3 border-b border-[#342F2A] gap-4">
                    <span className="col-span-4 micro-label text-[10px] text-[#B9B1A5]/70">
                      Application
                    </span>
                    <span className="col-span-8 text-xs text-[#F4F1EA] font-light leading-relaxed">
                      {selected.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
