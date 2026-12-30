import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { VILLAS } from '../data/villas';

interface FooterSectionProps {
  preselectedVillaId: string | null;
  onBackToTop: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  preselectedVillaId,
  onBackToTop,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [residence, setResidence] = useState(VILLAS[0].id);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedVillaId) {
      setResidence(preselectedVillaId);
      setSubmitted(false);
    }
  }, [preselectedVillaId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Private Acquisition Inquiry Section */}
      <section
        id="inquire"
        className="relative bg-[#F4F1EA] text-[#231F1E] pt-[120px] pb-[130px] lg:pt-[170px] lg:pb-[170px]"
      >
        <div className="w-full px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left Editorial Prompt */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="micro-label text-[#B5945B] mb-4">04 · Private Acquisition</p>
                <h2 className="section-display text-[#231F1E]">
                  Arrange a <span className="italic font-light text-[#B5945B]">discreet</span>{' '}
                  headland viewing.
                </h2>
                <p className="mt-8 text-[15px] leading-[1.82] text-[#655D56] font-light max-w-[40ch]">
                  All allocations are conducted exclusively through our private advisory desks in
                  Geneva, Milan, and the Cyclades. Helicopter transfers from Athens and Santorini
                  are arranged upon confirmation.
                </p>
              </div>

              <div className="mt-14 pt-8 border-t border-[#D8D2C5] grid grid-cols-2 gap-6 micro-label text-[10px]">
                <div>
                  <p className="text-[#655D56] mb-1.5">Direct Advisory</p>
                  <p className="text-[#231F1E] normal-case tracking-normal text-xs font-light">
                    advisory@aurelia-estates.com
                  </p>
                </div>
                <div>
                  <p className="text-[#655D56] mb-1.5">Private Line</p>
                  <p className="text-[#231F1E] normal-case tracking-normal text-xs font-light">
                    +41 22 518 09 40
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hairline Minimalist Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              {submitted ? (
                <div className="border-t border-b border-[#D8D2C5] py-16 space-y-6">
                  <div className="w-11 h-11 border border-[#B5945B] flex items-center justify-center text-[#B5945B]">
                    <Check size={18} strokeWidth={1.3} />
                  </div>
                  <h3 className="font-display text-4xl font-light text-[#231F1E]">
                    Dossier request registered.
                  </h3>
                  <p className="text-sm leading-[1.8] text-[#655D56] font-light max-w-[42ch]">
                    Thank you, {name}. A senior partner from our Geneva private office will contact{' '}
                    <span className="text-[#231F1E]">{email}</span> within twenty-four hours with
                    confidential architectural drawings and viewing windows for{' '}
                    <span className="text-[#231F1E]">
                      {VILLAS.find((v) => v.id === residence)?.name}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="micro-label text-[10px] text-[#B5945B] border-b border-[#B5945B] pb-1 hover:text-[#231F1E] hover:border-[#231F1E] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-9 border-t border-[#D8D2C5] pt-9">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block micro-label text-[10px] text-[#655D56] mb-3"
                    >
                      Principal Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Laurent"
                      className="w-full bg-transparent border-b border-[#D8D2C5] focus:border-[#B5945B] py-3 text-base font-light text-[#231F1E] placeholder:text-[#655D56]/45 focus:outline-none transition-colors rounded-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block micro-label text-[10px] text-[#655D56] mb-3"
                    >
                      Private Correspondence Email *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="office@family-trust.ch"
                      className="w-full bg-transparent border-b border-[#D8D2C5] focus:border-[#B5945B] py-3 text-base font-light text-[#231F1E] placeholder:text-[#655D56]/45 focus:outline-none transition-colors rounded-none"
                    />
                  </div>

                  <div>
                    <span className="block micro-label text-[10px] text-[#655D56] mb-4">
                      Residence of Interest
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {VILLAS.map((v) => {
                        const active = residence === v.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setResidence(v.id)}
                            className={`py-3 px-4 border text-left transition-colors duration-300 ${
                              active
                                ? 'border-[#1A1816] bg-[#1A1816] text-[#F4F1EA]'
                                : 'border-[#D8D2C5] text-[#231F1E] hover:border-[#B5945B]'
                            }`}
                          >
                            <span
                              className={`block micro-label text-[9px] ${
                                active ? 'text-[#B5945B]' : 'text-[#655D56]'
                              }`}
                            >
                              {v.index} · {v.price}
                            </span>
                            <span className="font-display text-xl font-light">{v.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="client-notes"
                      className="block micro-label text-[10px] text-[#655D56] mb-3"
                    >
                      Confidential Notes
                    </label>
                    <textarea
                      id="client-notes"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Preferred viewing dates, helicopter transfer, or representative details."
                      className="w-full bg-transparent border-b border-[#D8D2C5] focus:border-[#B5945B] py-3 text-sm font-light text-[#231F1E] placeholder:text-[#655D56]/45 focus:outline-none transition-colors resize-none rounded-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="micro-label text-[9px] text-[#655D56]">
                      Protected by strict NDA protocol
                    </span>
                    <button
                      type="submit"
                      className="px-9 py-4 bg-[#1A1816] text-[#F4F1EA] hover:bg-[#B5945B] hover:text-[#1A1816] transition-colors duration-300 micro-label text-[10px] inline-flex items-center justify-center gap-3 group"
                    >
                      <span>Request Dossier</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.35}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Espresso Charcoal Editorial Colophon Footer */}
      <footer className="bg-[#1A1816] text-[#F4F1EA] border-t border-[#342F2A] pt-20 pb-10">
        <div className="w-full px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#342F2A]">
            <div className="md:col-span-5">
              <p className="micro-label text-[10px] text-[#B5945B] mb-3">Private Offices</p>
              <p className="font-display italic text-2xl sm:text-3xl font-light text-[#F4F1EA]/95 max-w-[26ch]">
                Curating singular stone architecture on Europe’s last protected cliffs.
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="micro-label text-[10px] text-[#B9B1A5] mb-3">Geneva</p>
              <p className="text-xs leading-[1.9] text-[#F4F1EA]/75 font-light">
                Rue du Rhône 42
                <br />
                1204 Genève
                <br />
                Switzerland
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="micro-label text-[10px] text-[#B9B1A5] mb-3">Milan</p>
              <p className="text-xs leading-[1.9] text-[#F4F1EA]/75 font-light">
                Via Brera 19
                <br />
                20121 Milano
                <br />
                Italy
              </p>
            </div>
            <div className="md:col-span-3 flex flex-col md:items-end justify-between">
              <button
                type="button"
                onClick={onBackToTop}
                className="inline-flex items-center gap-3 micro-label text-[10px] text-[#F4F1EA] hover:text-[#B5945B] transition-colors self-start md:self-end"
              >
                <span>Return to Crest</span>
                <span className="w-9 h-9 border border-[#342F2A] flex items-center justify-center">
                  <ArrowUp size={13} strokeWidth={1.3} />
                </span>
              </button>
              <p className="micro-label text-[9px] text-[#B9B1A5]/70 mt-6 md:mt-0">
                36.4182° N · 25.4326° E
              </p>
            </div>
          </div>

          {/* Monumental Wordmark */}
          <div className="py-10 sm:py-14 overflow-hidden select-none">
            <p className="font-display font-light uppercase tracking-[0.14em] text-[#F4F1EA]/[0.08] text-center leading-none text-[clamp(3.2rem,14vw,13.5rem)] whitespace-nowrap">
              Aurelia
            </p>
          </div>

          <div className="pt-6 border-t border-[#342F2A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 micro-label text-[9px] text-[#B9B1A5]/70">
            <span>© {new Date().getFullYear()} Aurelia Estates SA. All Rights Reserved.</span>
            <span>Architectural Monograph · Edition IV</span>
          </div>
        </div>
      </footer>
    </>
  );
};
