import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, X } from 'lucide-react';
import type { FloorplanRoom, VillaData } from '../data/villas';

interface FloorplanDrawerProps {
  villa: VillaData | null;
  onClose: () => void;
  onInquire: (villa: VillaData) => void;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export const FloorplanDrawer: React.FC<FloorplanDrawerProps> = ({
  villa,
  onClose,
  onInquire,
}) => {
  const [levelIdx, setLevelIdx] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<FloorplanRoom | null>(null);

  useEffect(() => {
    if (villa) {
      setLevelIdx(1);
      setSelectedRoom(villa.levels[1]?.rooms[0] ?? null);
    }
  }, [villa]);

  useEffect(() => {
    if (!villa) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [villa, onClose]);

  const activeLevel = villa ? villa.levels[levelIdx] ?? villa.levels[0] : null;

  const handleLevelChange = (idx: number) => {
    setLevelIdx(idx);
    if (villa) {
      setSelectedRoom(villa.levels[idx]?.rooms[0] ?? null);
    }
  };

  return (
    <AnimatePresence>
      {villa && activeLevel && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${villa.name} Technical Specifications & Floorplan`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_LUXURY }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1816]/65 backdrop-blur-[2px]"
          />

          {/* Slide-Over Technical Panel */}
          <motion.aside
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.72, ease: EASE_LUXURY }}
            className="relative z-10 w-full max-w-[780px] h-full bg-[#F4F1EA] text-[#231F1E] border-l border-[#D8D2C5] overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header */}
              <div className="sticky top-0 z-20 bg-[#F4F1EA]/95 backdrop-blur-md border-b border-[#D8D2C5] px-6 sm:px-10 py-6 flex items-center justify-between">
                <div>
                  <p className="micro-label text-[10px] text-[#B5945B]">
                    Dossier {villa.blueprintCode} · {villa.location}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-light text-[#231F1E] leading-none mt-1">
                    {villa.name}{' '}
                    <span className="italic text-[#655D56] text-2xl sm:text-3xl">
                      {villa.index}
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close floorplan drawer"
                  className="w-11 h-11 border border-[#D8D2C5] hover:border-[#B5945B] hover:bg-[#1A1816] hover:text-[#F4F1EA] flex items-center justify-center transition-colors duration-300"
                >
                  <X size={16} strokeWidth={1.3} />
                </button>
              </div>

              {/* Architectural Hero Thumbnail */}
              <div className="relative w-full aspect-[16/7] overflow-hidden bg-[#1A1816] border-b border-[#D8D2C5]">
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 sm:left-10 right-6 sm:right-10 flex items-end justify-between text-[#F4F1EA]">
                  <div>
                    <p className="micro-label text-[10px] text-[#B5945B]">{villa.status}</p>
                    <p className="font-display italic text-2xl">{villa.subtitle}</p>
                  </div>
                  <p className="font-display text-3xl font-light">{villa.price}</p>
                </div>
              </div>

              {/* Level Switcher Tabs */}
              <div className="px-6 sm:px-10 pt-8">
                <div className="flex flex-wrap border-b border-[#D8D2C5] gap-0">
                  {villa.levels.map((lvl, idx) => {
                    const active = idx === levelIdx;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => handleLevelChange(idx)}
                        className={`relative py-3.5 px-4 sm:px-6 micro-label text-[10px] transition-colors ${
                          active
                            ? 'text-[#231F1E]'
                            : 'text-[#655D56] hover:text-[#231F1E]'
                        }`}
                      >
                        {lvl.label}
                        {active && (
                          <motion.span
                            layoutId="active-level-line"
                            transition={{ duration: 0.4, ease: EASE_LUXURY }}
                            className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#B5945B]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Level Summary Bar */}
                <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8D2C5]">
                  <p className="text-xs leading-relaxed text-[#655D56] font-light max-w-[46ch]">
                    {activeLevel.summary}
                  </p>
                  <div className="flex items-center gap-6 shrink-0 micro-label text-[10px]">
                    <div>
                      <span className="block text-[#655D56]/70">Datum</span>
                      <span className="text-[#231F1E]">{activeLevel.elevation}</span>
                    </div>
                    <div className="w-[1px] h-6 bg-[#D8D2C5]" />
                    <div>
                      <span className="block text-[#655D56]/70">Level Area</span>
                      <span className="text-[#231F1E]">{activeLevel.netArea}</span>
                    </div>
                  </div>
                </div>

                {/* Interactive SVG Architectural Floorplan */}
                <div className="mt-7 bg-[#1A1816] text-[#F4F1EA] p-5 sm:p-7 border border-[#342F2A] relative blueprint-grid">
                  <div className="flex items-center justify-between mb-4 micro-label text-[9px] text-[#B9B1A5] tracking-[0.2em]">
                    <span className="text-[#B5945B]">
                      {villa.blueprintCode} / {activeLevel.elevation}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Compass size={11} strokeWidth={1.3} className="text-[#B5945B]" />
                      {villa.orientation}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.svg
                      key={activeLevel.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, ease: EASE_LUXURY }}
                      viewBox="0 0 100 100"
                      className="w-full aspect-[16/10] overflow-visible"
                    >
                      <defs>
                        <pattern
                          id="pool-hatch"
                          width="3"
                          height="3"
                          patternTransform="rotate(45 0 0)"
                          patternUnits="userSpaceOnUse"
                        >
                          <line
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="3"
                            stroke="#B5945B"
                            strokeWidth="0.35"
                            strokeOpacity="0.4"
                          />
                        </pattern>
                      </defs>

                      {/* Outer Cliff Boundary Datum */}
                      <rect
                        x="2"
                        y="6"
                        width="96"
                        height="86"
                        fill="none"
                        stroke="#F4F1EA"
                        strokeOpacity="0.18"
                        strokeWidth="0.35"
                        strokeDasharray="1.5 1.5"
                      />

                      {activeLevel.rooms.map((room) => {
                        const isSelected = selectedRoom?.id === room.id;
                        return (
                          <g
                            key={room.id}
                            onClick={() => setSelectedRoom(room)}
                            className="cursor-pointer group"
                          >
                            <rect
                              x={room.x}
                              y={room.y}
                              width={room.w}
                              height={room.h}
                              fill={
                                isSelected
                                  ? 'rgba(181, 148, 91, 0.24)'
                                  : room.isPool
                                    ? 'url(#pool-hatch)'
                                    : room.isTerrace
                                      ? 'rgba(244, 241, 234, 0.04)'
                                      : 'rgba(244, 241, 234, 0.07)'
                              }
                              stroke={isSelected ? '#B5945B' : '#F4F1EA'}
                              strokeOpacity={isSelected ? 1 : 0.45}
                              strokeWidth={isSelected ? '0.6' : '0.35'}
                            />
                            <text
                              x={room.x + room.w / 2}
                              y={room.y + room.h / 2 - 1.5}
                              textAnchor="middle"
                              fill={isSelected ? '#B5945B' : '#F4F1EA'}
                              fontSize="2.7"
                              letterSpacing="0.35"
                              fontFamily="Plus Jakarta Sans, sans-serif"
                            >
                              {room.code}
                            </text>
                            <text
                              x={room.x + room.w / 2}
                              y={room.y + room.h / 2 + 2.8}
                              textAnchor="middle"
                              fill="#B9B1A5"
                              fontSize="2.1"
                              fontFamily="Plus Jakarta Sans, sans-serif"
                            >
                              {room.area}
                            </text>
                          </g>
                        );
                      })}

                      {/* Scale Bar */}
                      <line x1="5" y1="95.5" x2="25" y2="95.5" stroke="#B5945B" strokeWidth="0.4" />
                      <line x1="5" y1="94.2" x2="5" y2="96.8" stroke="#B5945B" strokeWidth="0.4" />
                      <line x1="25" y1="94.2" x2="25" y2="96.8" stroke="#B5945B" strokeWidth="0.4" />
                      <text
                        x="28"
                        y="96.6"
                        fill="#B9B1A5"
                        fontSize="2.1"
                        letterSpacing="0.25"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        SCALE 1:100 · 10M
                      </text>
                    </motion.svg>
                  </AnimatePresence>

                  {/* Selected Room Readout */}
                  {selectedRoom && (
                    <div className="mt-4 pt-4 border-t border-[#342F2A] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="micro-label text-[9px] text-[#B5945B]">
                          Zone {selectedRoom.code}
                        </span>
                        <p className="font-display text-2xl font-light text-[#F4F1EA]">
                          {selectedRoom.name}
                        </p>
                      </div>
                      <div className="sm:text-right">
                        <p className="micro-label text-[10px] text-[#F4F1EA]">
                          {selectedRoom.area}
                        </p>
                        <p className="text-xs text-[#B9B1A5] font-light">{selectedRoom.material}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Clickable Room Schedule List */}
                <div className="mt-6 border-t border-[#D8D2C5]">
                  {activeLevel.rooms.map((room) => {
                    const isSelected = selectedRoom?.id === room.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoom(room)}
                        className={`w-full py-3.5 border-b border-[#D8D2C5] flex items-center justify-between text-left transition-colors ${
                          isSelected
                            ? 'text-[#231F1E] bg-[#ECE7DC]/70 px-3 -mx-0'
                            : 'text-[#655D56] hover:text-[#231F1E]'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={`micro-label text-[10px] ${
                              isSelected ? 'text-[#B5945B]' : 'text-[#655D56]/70'
                            }`}
                          >
                            {room.code}
                          </span>
                          <span className="text-xs sm:text-sm font-light">{room.name}</span>
                        </div>
                        <span className="micro-label text-[10px]">{room.area}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Full Technical Specification Table */}
                <div className="mt-10 pb-10">
                  <p className="micro-label text-[10px] text-[#B5945B] mb-4">
                    Technical Specification Matrix
                  </p>
                  <div className="border-t border-[#D8D2C5]">
                    {[
                      ['Total Internal Footprint', villa.internalArea],
                      ['Covered & Open Terraces', villa.terraceArea],
                      ['Protected Headland Plot', villa.plotArea],
                      ['Private Suites', `${villa.suites} En-Suite Pavilions`],
                      ['Water Basin', villa.poolSpec],
                      ['Interior Clear Height', villa.ceilingHeight],
                      ['Solar Orientation', villa.orientation],
                      ['Targeted Handover', villa.completion],
                    ].map(([label, val]) => (
                      <div
                        key={label}
                        className="grid grid-cols-12 py-3.5 border-b border-[#D8D2C5] gap-4 items-baseline"
                      >
                        <span className="col-span-5 micro-label text-[10px] text-[#655D56]">
                          {label}
                        </span>
                        <span className="col-span-7 text-sm font-light text-[#231F1E] text-right">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Drawer Action Footer */}
            <div className="sticky bottom-0 z-20 bg-[#F4F1EA] border-t border-[#D8D2C5] px-6 sm:px-10 py-5 flex items-center justify-between gap-4">
              <div className="hidden sm:block">
                <p className="micro-label text-[9px] text-[#655D56]">Confidential Dossier</p>
                <p className="text-xs text-[#231F1E] font-light">CAD / BIM Package Upon Request</p>
              </div>
              <button
                type="button"
                onClick={() => onInquire(villa)}
                className="w-full sm:w-auto px-8 py-4 bg-[#1A1816] text-[#F4F1EA] hover:bg-[#B5945B] hover:text-[#1A1816] transition-colors duration-300 micro-label text-[10px] inline-flex items-center justify-center gap-3 group"
              >
                <span>Request Private Viewing</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.35}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
