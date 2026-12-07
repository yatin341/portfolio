import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TechStackSection from './components/TechStackSection';
import ShowcaseSection from './components/ShowcaseSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const targetRef = useRef(0);
  const smoothRef = useRef(0);

  useEffect(() => {
    const updateTarget = () => {
      const maxHeroScroll = window.innerHeight * 1.65;
      targetRef.current = Math.min(1, Math.max(0, window.scrollY / Math.max(1, maxHeroScroll)));
    };

    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);

    let rafId = 0;
    const tick = () => {
      const diff = targetRef.current - smoothRef.current;
      if (Math.abs(diff) > 0.00025) {
        smoothRef.current += diff * 0.085;
        setScrollProgress(smoothRef.current);
      } else if (smoothRef.current !== targetRef.current) {
        smoothRef.current = targetRef.current;
        setScrollProgress(smoothRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
    };
  }, []);

  const [isDarkFooter, setIsDarkFooter] = useState(false);

  useEffect(() => {
    const checkFooter = () => {
      const contactEl = document.getElementById('contact');
      if (!contactEl) return;
      const rect = contactEl.getBoundingClientRect();
      setIsDarkFooter(rect.top <= 68);
    };
    window.addEventListener('scroll', checkFooter, { passive: true });
    return () => window.removeEventListener('scroll', checkFooter);
  }, []);

  const isLightNavbar = scrollProgress > 0.68 && !isDarkFooter;

  return (
    <div style={{ backgroundColor: scrollProgress > 0.72 ? '#f7f7f9' : '#000000' }}>
      <Navbar isLightMode={isLightNavbar} />
      <main>
        <HeroSection scrollProgress={scrollProgress} />
        <TechStackSection />
        <ShowcaseSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
}
