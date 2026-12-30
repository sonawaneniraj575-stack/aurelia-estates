import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PILLARS = [
  { metric: '04', label: 'Headland Plots', detail: 'Zero shared sightlines' },
  { metric: '1,640', label: 'Max Internal m²', detail: 'Across three cliff datums' },
  { metric: '100%', label: 'Roman Travertine', detail: 'Quarry-matched vein cut' },
  { metric: '2027', label: 'First Handover', detail: 'Private turnkey completion' },
];

export const EditorialManifesto: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const reveals = sectionRef.current?.querySelectorAll('.manifesto-reveal');
      if (reveals && reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (imageWrapRef.current && imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative bg-[#F4F1EA] text-[#231F1E] pt-[120px] pb-[130px] lg:pt-[170px] lg:pb-[180px] border-b border-[#D8D2C5]"
    >
      <div className="w-full px-6 md:px-12 lg:px-16">
        {/* Top Asymmetric Metadata Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#D8D2C5]">
          <div className="lg:col-span-3 manifesto-reveal">
            <p className="micro-label text-[#B5945B] mb-2">01 · Philosophy</p>
            <p className="micro-label text-[10px] text-[#655D56]">Architecture as Topography</p>
          </div>
          <div className="lg:col-span-9 manifesto-reveal">
            <h2 className="section-display text-[#231F1E] max-w-[18ch]">
              Residences conceived not to occupy the cliff,{' '}
              <span className="italic font-light text-[#B5945B]">but to continue it.</span>
            </h2>
          </div>
        </div>

        {/* Magazine-Style Asymmetric Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-12 pt-14 lg:pt-20">
          {/* Left Narrow Editorial Column */}
          <div className="lg:col-span-4 lg:pr-8 flex flex-col justify-between manifesto-reveal">
            <div className="space-y-6">
              <p className="text-[15px] leading-[1.82] text-[#231F1E]/85 font-light max-w-[44ch]">
                Across four protected Mediterranean escarpments, Aurelia Estates commissions
                singular monolithic dwellings anchored deep into coastal limestone. Each residence
                is positioned around seasonal solar azimuths, prevailing sea winds, and absolute
                acoustic solitude.
              </p>
              <p className="text-[15px] leading-[1.82] text-[#655D56] font-light max-w-[44ch]">
                Nothing ornamental competes with the horizon. Every reveal is resolved in honed
                vein-cut travertine, unlacquered champagne brass, kiln-smoked European oak, and
                floor-to-ceiling pocket glazing that disappears into solid stone walls.
              </p>
            </div>

            <div className="mt-14 pt-6 border-t border-[#D8D2C5] flex items-center justify-between">
              <span className="micro-label text-[10px] text-[#655D56]">Architectural Studio</span>
              <span className="font-display italic text-xl text-[#231F1E]">
                Atelier Varenne &amp; Partners
              </span>
            </div>
          </div>

          {/* Center Hairline Vertical Rule + Quiet Spacing */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <div className="w-[1px] h-full bg-[#D8D2C5]" />
          </div>

          {/* Right Offset Tall Architectural Image */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              ref={imageWrapRef}
              className="relative w-full aspect-[4/3] lg:aspect-[16/11] overflow-hidden bg-[#ECE7DC]"
            >
              <img
                ref={imageRef}
                src="/images/villa-caldera.jpg"
                alt="Curved travertine colonnade and sunken lounge at Villa Caldera"
                className="w-full h-full object-cover will-change-transform"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 micro-label text-[10px] text-[#655D56]">
              <span>Fig. 01 — Colonnade Shadow Study · South Terrace</span>
              <span>Honed Tivoli Travertine · Unfilled</span>
            </div>
          </div>
        </div>

        {/* Hairline Quantitative Ledger (Zero Boxes / Zero Shadows) */}
        <div className="mt-24 lg:mt-32 border-t border-b border-[#D8D2C5] grid grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => (
            <div
              key={item.label}
              className={`manifesto-reveal py-10 lg:py-12 px-4 sm:px-8 flex flex-col justify-between ${
                idx % 2 === 1 ? 'border-l border-[#D8D2C5]' : ''
              } ${idx >= 2 ? 'border-t lg:border-t-0 lg:border-l border-[#D8D2C5]' : ''}`}
            >
              <span className="font-display text-5xl sm:text-6xl font-light text-[#231F1E] leading-none tracking-tight tabular-nums">
                {item.metric}
              </span>
              <div className="mt-6">
                <p className="micro-label text-[11px] text-[#231F1E]">{item.label}</p>
                <p className="text-xs text-[#655D56] mt-1 font-light">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
