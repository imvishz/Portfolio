import React, { useState, useEffect } from 'react';
import MatrixBackground from './components/MatrixBackgroud';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [typewriterText, setTypewriterText] = useState<string>('');
  const [currentTitleIndex, setCurrentTitleIndex] = useState<number>(0);
  
  const titles: string[] = [
    'Frontend Developer',
    'Angular Expert',
    'React Developer',
    'UI/UX Specialist'
  ];

  useEffect(() => {
    const currentTitle = titles[currentTitleIndex];
    let currentIndex = 0;
    
    const typeInterval = setInterval(() => {
      if (currentIndex <= currentTitle.length) {
        setTypewriterText(currentTitle.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
          setTypewriterText('');
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [currentTitleIndex, titles]);

  const scrollToSection = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 text-white relative overflow-hidden">
      <MatrixBackground />
      
      {/* HUD Corner Elements */}
      <div className="fixed top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-cyan-400 pointer-events-none z-50"></div>
      <div className="fixed top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-cyan-400 pointer-events-none z-50"></div>
      <div className="fixed bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-cyan-400 pointer-events-none z-50"></div>
      <div className="fixed bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-cyan-400 pointer-events-none z-50"></div>

      <Navigation 
        activeSection={activeSection} 
        scrollToSection={scrollToSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

    <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;