import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialManifesto } from './components/EditorialManifesto';
import { VillaShowcase } from './components/VillaShowcase';
import { DarkSanctuarySection } from './components/DarkSanctuarySection';
import { FloorplanDrawer } from './components/FloorplanDrawer';
import { FooterSection } from './components/FooterSection';
import type { VillaData } from './data/villas';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedVilla, setSelectedVilla] = useState<VillaData | null>(null);
  const [preselectedInquiryId, setPreselectedInquiryId] = useState<string | null>(null);

  // Initialize Lenis smooth scrolling synced tightly with GSAP's ticker
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts and images settle
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while preloader or floorplan drawer is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (!preloaderDone || selectedVilla) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [preloaderDone, selectedVilla]);

  const scrollToTarget = useCallback((selector: string) => {
    if (selector === '#top') {
      lenisRef.current?.scrollTo(0, { duration: 1.4 });
      return;
    }
    const target = document.querySelector(selector) as HTMLElement | null;
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4, offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInquireFromDrawer = useCallback(
    (villa: VillaData) => {
      setPreselectedInquiryId(villa.id);
      setSelectedVilla(null);
      window.setTimeout(() => {
        scrollToTarget('#inquire');
      }, 280);
    },
    [scrollToTarget]
  );

  return (
    <div className="relative bg-[#F4F1EA] text-[#231F1E] min-h-screen">
      {/* Subtle Print Grain */}
      <div className="fixed inset-0 z-[5] editorial-grain pointer-events-none" aria-hidden="true" />

      {/* Custom Brass Cursor (desktop fine pointers) */}
      <CustomCursor />

      {/* Vertical Split Curtain Preloader */}
      <Preloader
        onComplete={() => {
          setPreloaderDone(true);
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
        }}
      />

      {/* Minimalist Fixed Editorial Navigation */}
      <Navbar onNavigate={scrollToTarget} />

      <main className="relative z-10">
        <HeroSection
          ready={preloaderDone}
          onExplore={() => scrollToTarget('#residences')}
        />

        <EditorialManifesto />

        <VillaShowcase onSelectVilla={setSelectedVilla} />

        <DarkSanctuarySection />

        <FooterSection
          preselectedVillaId={preselectedInquiryId}
          onBackToTop={() => scrollToTarget('#top')}
        />
      </main>

      {/* Interactive Technical Floorplan Slide-Over Drawer */}
      <FloorplanDrawer
        villa={selectedVilla}
        onClose={() => setSelectedVilla(null)}
        onInquire={handleInquireFromDrawer}
      />
    </div>
  );
}

export default App;
