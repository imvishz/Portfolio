export interface Experience {
    title: string;
    company: string;
    period: string;
    highlights: string[];
  }
  
  export interface Skills {
    technical: string[];
    business: string[];
  }
  
  export interface NavigationProps {
    activeSection: string;
    scrollToSection: (id: string) => void;
    isMenuOpen: boolean;
    setIsMenuOpen: (open: boolean) => void;
  }
  
  export interface HeroSectionProps {
    scrollToSection: (id: string) => void;
    typewriterText: string;
  }