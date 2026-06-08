/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProposalSection from './components/ProposalSection';
import ServicesSection from './components/ServicesSection';
import ValuesSection from './components/ValuesSection';
import FeedbackSection from './components/FeedbackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('profil');

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  // Scroll spy to detect active section in viewport
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['profil', 'modernisasi', 'layanan', 'nilai', 'komunitas', 'kontak'];
      const scrollPosition = window.scrollY + 120; // offset of header + threshold

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafbfb] text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">
      {/* 1. Header (Sticky Nav) */}
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />

      {/* 2. Main content sections */}
      <main className="relative">
        <Hero onLearnMoreClick={() => scrollToSection('modernisasi')} />
        <ProposalSection />
        <ServicesSection />
        <ValuesSection />
        <FeedbackSection />
        <ContactSection />
      </main>

      {/* 3. Footer */}
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}
