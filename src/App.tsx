import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';
import ProcessSection from './components/ProcessSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ThemeSwitcher from './components/ThemeSwitcher';
import WhatsAppBookingModal from './components/WhatsAppBookingModal';
import { NAV_ITEMS, type ProjectTypeOption } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectTypeOption>('Web Application');

  const openBooking = useCallback((projectType?: ProjectTypeOption) => {
    if (projectType) {
      setSelectedProjectType(projectType);
    }
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // GSAP + ScrollTrigger Motion Choreography
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero Mask Reveal
      gsap.from('.hero-mask', {
        yPercent: 108,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        delay: 0.18,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-visual', {
        scale: 0.95,
        opacity: 0,
        duration: 1.05,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Section Heading Reveals
      gsap.utils.toArray<HTMLElement>('.reveal-mask').forEach((heading) => {
        gsap.from(heading, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Card Batch Reveals
      ScrollTrigger.batch('.reveal-card', {
        start: 'top 88%',
        once: true,
        onEnter: (elements) => {
          gsap.from(elements, {
            y: 28,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          });
        },
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--accent-contrast)]"
      >
        الانتقال إلى المحتوى الرئيسي
      </a>

      <ScrollProgress />
      <Navbar activeSection={activeSection} onOpenBooking={() => openBooking()} />

      <main>
        <HeroSection onOpenBooking={() => openBooking()} />
        <AboutSection />
        <ServicesSection onSelectService={(type) => openBooking(type)} />
        <SkillsSection />
        <ProcessSection />
        <ContactSection onOpenBooking={() => openBooking()} />
      </main>

      <Footer onOpenBooking={() => openBooking()} />
      <ThemeSwitcher />
      <FloatingWhatsApp onClick={() => openBooking()} />

      <WhatsAppBookingModal
        open={bookingOpen}
        initialProjectType={selectedProjectType}
        onClose={closeBooking}
      />
    </div>
  );
}
