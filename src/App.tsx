import React, { useState, useEffect } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Background3D } from './components/Background3D';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Skills3DSphere } from './components/Skills3DSphere';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { AchievementsSection } from './components/AchievementsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { FloatingDeveloper3D } from './components/FloatingDeveloper3D';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { useGsapScrollAnimations } from './utils/useGsapScrollAnimations';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState('hero');

  useGsapScrollAnimations();

  // Intersection Observer for scroll storytelling chapter updates
  useEffect(() => {
    if (loading) return;

    const sections = ['hero', 'about', 'education', 'experience', 'skills', 'projects', 'services', 'achievements', 'testimonials', 'contact'];
    
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.3
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  const handleNavigate = (sectionId: string) => {
    setCurrentSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#060103] text-white font-sans antialiased selection:bg-red-600 selection:text-white relative overflow-x-hidden cursor-none">
      {/* Mont-Fort Interactive Custom Cursor */}
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 3D WebGL Background Starfield & Polyhedron Scene */}
      <Background3D currentSection={currentSection} />

      {/* Floating Glass Navbar */}
      <Navbar currentSection={currentSection} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main className="relative z-10 space-y-12">
        <HeroSection currentSection={currentSection} onNavigate={handleNavigate} />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <Skills3DSphere />
        <ProjectsSection />
        <ServicesSection onNavigate={handleNavigate} />
        <AchievementsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 3D Male Developer Companion */}
      <FloatingDeveloper3D currentSection={currentSection} onNavigate={handleNavigate} />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloat />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
}
