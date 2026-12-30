import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Compass, Layers } from 'lucide-react';
import { VILLAS, type VillaData } from '../data/villas';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface VillaShowcaseProps {
  onSelectVilla: (villa: VillaData) => void;
}

const BlueprintOverlay: React.FC<{ villa: VillaData; active: boolean }> = ({ villa, active }) => (
  <div
    className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
      active
        ? 'opacity-100 bg-[#1A1816]/48 blueprint-grid'
        : 'opacity-0 group-hover:opacity-100 bg-[#1A1816]/18'
    }`}
  >
    <svg
      viewBox="0 0 800 540"
      className="w-full h-full stroke-[#F4F1EA]/55 fill-none"
      preserveAspectRatio="none"
    >
      {/* Fine Architectural Datum Lines */}
      <line x1="0" y1="90" x2="800" y2="90" strokeWidth="0.6" strokeDasharray="6 6" />
      <line x1="0" y1="450" x2="800" y2="450" strokeWidth="0.6" strokeDasharray="6 6" />
      <line x1="90" y1="0" x2="90" y2="540" strokeWidth="0.6" strokeDasharray="6 6" />
      <line x1="710" y1="0" x2="710" y2="540" strokeWidth="0.6" strokeDasharray="6 6" />

      {/* Center Section Axis */}
      <line x1="400" y1="40" x2="400" y2="500" stroke="#B5945B" strokeWidth="0.8" strokeDasharray="10 5 2 5" />
      <line x1="40" y1="270" x2="760" y2="270" stroke="#B5945B" strokeWidth="0.7" strokeDasharray="10 5 2 5" />

      {/* Architectural Elevation Wireframe Overlay */}
      <rect x="135" y="165" width="530" height="120" stroke="#F4F1EA" strokeWidth="0.8" strokeOpacity="0.65" />
      <rect x="180" y="285" width="440" height="90" stroke="#B5945B" strokeWidth="0.8" strokeOpacity="0.75" />
      <line x1="135" y1="145" x2="665" y2="145" stroke="#B5945B" strokeWidth="0.8" />
      <line x1="135" y1="139" x2="135" y2="151" stroke="#B5945B" strokeWidth="0.8" />
      <line x1="665" y1="139" x2="665" y2="151" stroke="#B5945B" strokeWidth="0.8" />

      {/* Corner Registration Marks */}
      <path d="M24 44 L24 24 L44 24" stroke="#B5945B" strokeWidth="1.2" />
      <path d="M756 24 L776 24 L776 44" stroke="#B5945B" strokeWidth="1.2" />
      <path d="M24 496 L24 516 L44 516" stroke="#B5945B" strokeWidth="1.2" />
      <path d="M756 516 L776 516 L776 496" stroke="#B5945B" strokeWidth="1.2" />

      {/* Elevation Callouts */}
      <circle cx="400" cy="270" r="18" stroke="#B5945B" strokeWidth="0.8" />
      <circle cx="400" cy="270" r="2.5" fill="#B5945B" />
    </svg>

    {/* CAD Label Strip Top */}
    <div className="absolute top-4 left-5 right-5 flex items-center justify-between micro-label text-[9px] text-[#F4F1EA]/90 tracking-[0.2em]">
      <span className="text-[#B5945B]">{villa.blueprintCode}</span>
      <span>{villa.blueprintDatum}</span>
    </div>

    {/* CAD Label Strip Bottom */}
    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between micro-label text-[9px] text-[#F4F1EA]/85 tracking-[0.18em]">
      <span>{villa.orientation}</span>
      <span>{villa.internalArea} INTERNAL</span>
    </div>
  </div>
);

export const VillaShowcase: React.FC<VillaShowcaseProps> = ({ onSelectVilla }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [blueprintIds, setBlueprintIds] = useState<Record<string, boolean>>({});

  const toggleBlueprint = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setBlueprintIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop pinned horizontal scroll showcase
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const container = sectionRef.current;
        if (!track || !container) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const scrollTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: () => `+=${getScrollDistance() * 1.15}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                VILLAS.length - 1,
                Math.floor(self.progress * VILLAS.length + 0.15)
              );
              setActiveIndex(idx);
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }
            },
          },
        });

        // Subtle horizontal parallax inside each villa image frame
        const images = track.querySelectorAll<HTMLImageElement>('.villa-parallax-img');
        images.forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -7, scale: 1.14 },
            {
              xPercent: 7,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.villa-slide') || img,
                containerAnimation: scrollTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });

      // Mobile / tablet vertical editorial stack parallax
      mm.add('(max-width: 1023px)', () => {
        const cards = sectionRef.current?.querySelectorAll('.villa-slide');
        cards?.forEach((card) => {
          const img = card.querySelector('.villa-parallax-img');
          if (!img) return;
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1.0,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="relative bg-[#F4F1EA] text-[#231F1E] overflow-hidden"
    >
      {/* Desktop Pinned Layout */}
      <div className="hidden lg:flex flex-col h-[100svh] justify-between pt-[92px] pb-8">
        {/* Top Header Hairline */}
        <div className="px-16 pb-5 border-b border-[#D8D2C5] flex items-end justify-between shrink-0">
          <div className="flex items-baseline gap-6">
            <span className="micro-label text-[#B5945B]">02 · The Collection</span>
            <h2 className="font-display text-4xl font-light text-[#231F1E] tracking-tight">
              Four Signature <span className="italic">Cliffside Villas</span>
            </h2>
          </div>
          <p className="micro-label text-[10px] text-[#655D56] flex items-center gap-2">
            <Compass size={13} strokeWidth={1.25} className="text-[#B5945B]" />
            Scroll to traverse headlands
          </p>
        </div>

        {/* Horizontal Track */}
        <div className="flex-1 flex items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-stretch h-full pl-16 pr-[14vw] gap-16 xl:gap-24 will-change-transform"
          >
            {VILLAS.map((villa) => {
              const showBlueprint = Boolean(blueprintIds[villa.id]);
              return (
                <article
                  key={villa.id}
                  className="villa-slide w-[78vw] xl:w-[70vw] max-w-[1180px] shrink-0 grid grid-cols-12 gap-10 xl:gap-14 items-center py-8"
                >
                  {/* Large Architectural Frame with Parallax & Blueprint Overlay */}
                  <div className="col-span-7 relative">
                    <div
                      role="button"
                      tabIndex={0}
                      data-cursor="explore"
                      onClick={() => onSelectVilla(villa)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectVilla(villa);
                        }
                      }}
                      className="group relative aspect-[4/3] w-full max-h-[60vh] overflow-hidden bg-[#1A1816] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B5945B]"
                    >
                      <img
                        src={villa.image}
                        alt={`${villa.name} — ${villa.subtitle}`}
                        className={`villa-parallax-img w-full h-full object-cover will-change-transform transition-all duration-700 ${
                          showBlueprint ? 'grayscale-[65%] contrast-[1.08]' : ''
                        }`}
                      />
                      <BlueprintOverlay villa={villa} active={showBlueprint} />
                    </div>

                    {/* Hairline Caption & Blueprint Toggle under Image */}
                    <div className="mt-4 flex items-center justify-between micro-label text-[10px] text-[#655D56]">
                      <span>{villa.coordinates}</span>
                      <button
                        type="button"
                        onClick={(e) => toggleBlueprint(e, villa.id)}
                        className={`inline-flex items-center gap-2 pb-0.5 border-b transition-colors ${
                          showBlueprint
                            ? 'text-[#B5945B] border-[#B5945B]'
                            : 'text-[#231F1E] border-[#D8D2C5] hover:border-[#B5945B] hover:text-[#B5945B]'
                        }`}
                      >
                        <Layers size={12} strokeWidth={1.35} />
                        <span>{showBlueprint ? 'Hide CAD Overlay' : 'Blueprint Overlay'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Asymmetric Editorial Info Column */}
                  <div className="col-span-5 flex flex-col justify-between pl-6 border-l border-[#D8D2C5] py-2">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-display text-5xl font-light text-[#B5945B] leading-none">
                          {villa.index}
                        </span>
                        <span className="micro-label text-[10px] text-[#655D56] border border-[#D8D2C5] px-3 py-1.5">
                          {villa.status}
                        </span>
                      </div>

                      <h3 className="font-display text-5xl xl:text-6xl font-light text-[#231F1E] leading-[0.98] tracking-tight">
                        {villa.name}
                      </h3>
                      <p className="font-display italic text-2xl text-[#655D56] mt-1">
                        {villa.subtitle}
                      </p>

                      <p className="mt-6 text-[14px] leading-[1.78] text-[#655D56] font-light max-w-[38ch]">
                        {villa.architectNote}
                      </p>
                    </div>

                    {/* Hairline Technical Specs */}
                    <div className="mt-8 border-t border-[#D8D2C5]">
                      <div className="grid grid-cols-2 border-b border-[#D8D2C5] py-3.5">
                        <span className="micro-label text-[10px] text-[#655D56]">Internal Area</span>
                        <span className="text-sm text-[#231F1E] text-right font-light">
                          {villa.internalArea}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-[#D8D2C5] py-3.5">
                        <span className="micro-label text-[10px] text-[#655D56]">Suites / Pool</span>
                        <span className="text-sm text-[#231F1E] text-right font-light">
                          {villa.suites} Suites · {villa.poolSpec.split(' ')[0]}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-[#D8D2C5] py-3.5">
                        <span className="micro-label text-[10px] text-[#655D56]">Allocation</span>
                        <span className="font-display text-xl text-[#231F1E] text-right leading-none">
                          {villa.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectVilla(villa)}
                        className="mt-6 w-full py-4 border border-[#231F1E] bg-transparent hover:bg-[#1A1816] hover:text-[#F4F1EA] hover:border-[#1A1816] transition-colors duration-300 flex items-center justify-between px-5 group micro-label text-[10px]"
                      >
                        <span>Inspect Floorplan &amp; Specs</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.3}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Hairline */}
        <div className="px-16 pt-4 border-t border-[#D8D2C5] flex items-center gap-8 shrink-0">
          <div className="micro-label text-[11px] tabular-nums flex items-center gap-2 shrink-0">
            <span className="text-[#231F1E]">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="text-[#D8D2C5]">/</span>
            <span className="text-[#655D56]">{String(VILLAS.length).padStart(2, '0')}</span>
          </div>

          <div className="relative h-[1px] flex-1 bg-[#D8D2C5]">
            <div
              ref={progressBarRef}
              className="absolute inset-0 bg-[#B5945B] origin-left scale-x-0 will-change-transform"
            />
          </div>

          <div className="flex items-center gap-6 micro-label text-[10px] shrink-0">
            {VILLAS.map((v, i) => (
              <span
                key={v.id}
                className={`transition-colors duration-300 ${
                  i === activeIndex ? 'text-[#B5945B]' : 'text-[#655D56]/60'
                }`}
              >
                {v.name.replace('Villa ', '')}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Editorial Stack */}
      <div className="lg:hidden px-6 md:px-12 py-[120px]">
        <div className="pb-10 border-b border-[#D8D2C5] mb-12">
          <p className="micro-label text-[#B5945B] mb-2">02 · The Collection</p>
          <h2 className="section-display text-[#231F1E]">
            Four Signature <span className="italic">Cliffside Villas</span>
          </h2>
        </div>

        <div className="space-y-24">
          {VILLAS.map((villa) => {
            const showBlueprint = Boolean(blueprintIds[villa.id]);
            return (
              <article key={villa.id} className="villa-slide">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectVilla(villa)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectVilla(villa);
                    }
                  }}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-[#1A1816]"
                >
                  <img
                    src={villa.image}
                    alt={`${villa.name} — ${villa.subtitle}`}
                    className={`villa-parallax-img w-full h-full object-cover will-change-transform ${
                      showBlueprint ? 'grayscale-[65%]' : ''
                    }`}
                  />
                  <BlueprintOverlay villa={villa} active={showBlueprint} />
                </div>

                <div className="mt-4 flex items-center justify-between micro-label text-[10px] text-[#655D56]">
                  <span>
                    {villa.index} · {villa.elevation}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => toggleBlueprint(e, villa.id)}
                    className={`inline-flex items-center gap-1.5 border-b pb-0.5 ${
                      showBlueprint
                        ? 'text-[#B5945B] border-[#B5945B]'
                        : 'text-[#231F1E] border-[#D8D2C5]'
                    }`}
                  >
                    <Layers size={11} strokeWidth={1.3} />
                    <span>{showBlueprint ? 'Hide CAD' : 'Blueprint'}</span>
                  </button>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-4xl font-light text-[#231F1E]">{villa.name}</h3>
                  <p className="font-display italic text-xl text-[#655D56]">{villa.subtitle}</p>
                  <p className="mt-4 text-sm leading-[1.78] text-[#655D56] font-light">
                    {villa.architectNote}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#D8D2C5]">
                  <div className="flex justify-between py-3 border-b border-[#D8D2C5]">
                    <span className="micro-label text-[10px] text-[#655D56]">Internal Area</span>
                    <span className="text-sm font-light">{villa.internalArea}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-[#D8D2C5]">
                    <span className="micro-label text-[10px] text-[#655D56]">Allocation</span>
                    <span className="font-display text-xl leading-none">{villa.price}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectVilla(villa)}
                  className="mt-6 w-full py-4 border border-[#231F1E] micro-label text-[10px] flex items-center justify-between px-5 hover:bg-[#1A1816] hover:text-[#F4F1EA] transition-colors"
                >
                  <span>Inspect Floorplan &amp; Specs</span>
                  <ArrowUpRight size={14} strokeWidth={1.3} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
