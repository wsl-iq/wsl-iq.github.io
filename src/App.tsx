import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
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

  // Rich, GPU-composited GSAP Scroll-Triggered Animation System
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance Mask Reveal
      gsap.from('.hero-mask', {
        yPercent: 108,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        stagger: 0.07,
        delay: 0.16,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-visual', {
        scale: 0.94,
        rotation: 2.5,
        opacity: 0,
        duration: 0.95,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 2. Hero Scroll-Scrubbed Parallax Depth
      const heroSection = document.getElementById('home');
      if (heroSection) {
        gsap.to('.hero-parallax-text', {
          y: 44,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        gsap.to('.hero-parallax-visual', {
          y: -36,
          scale: 0.94,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // 3. Directional Section Heading Reveals
      gsap.utils.toArray<HTMLElement>('.scroll-heading').forEach((heading) => {
        gsap.from(heading, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 4. Scroll-Linked Hairline Divider Expand (RTL right-to-left)
      gsap.utils.toArray<HTMLElement>('.scroll-rule').forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          duration: 0.9,
          ease: 'power3.inOut',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rule,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // 5. Staggered Scroll-Triggered Card Groups
      gsap.utils.toArray<HTMLElement>('.scroll-stagger-group').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('.scroll-stagger-item');
        if (items.length === 0) return;

        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 6. Scroll-Scrubbed Process Timeline Rail
      const processRail = document.querySelector<HTMLElement>('.process-scrub-rail');
      const processSection = document.getElementById('process');
      if (processRail && processSection) {
        gsap.fromTo(
          processRail,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: processSection,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          },
        );
      }
    }, root);

    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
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
        <ProjectsSection />
        <ServicesSection onSelectService={(type) => openBooking(type)} />
        <AboutSection />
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
