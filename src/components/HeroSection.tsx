import React, { useEffect, useState } from "react";
import { Mail, Linkedin, ChevronDown, MapPin } from "lucide-react";

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
  const titles = ["Frontend Developer", "Angular Expert", "React Developer", "UI/UX Specialist"];
  const [typewriterText, setTypewriterText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const title = titles[index];
    let i = 0;

    const typeInterval = setInterval(() => {
      if (i <= title.length) {
        setTypewriterText(title.slice(0, i));
        i++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % titles.length);
        }, 1500);
      }
    }, 120);

    return () => clearInterval(typeInterval);
  }, [index]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden"
    >
      <div className="text-center relative z-10 animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent hud-text">
          Vishnu Muthusubramani
        </h1>

        <p className="text-xl md:text-3xl text-cyan-300 font-mono h-10 mb-6 transition-all duration-300">
          {typewriterText}
          <span className="border-r-2 border-cyan-400 ml-1 animate-pulse"></span>
        </p>

        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
          7+ years of experience building scalable and responsive web applications
        </p>

        <div className="flex items-center justify-center gap-2 text-gray-400 mb-8">
          <MapPin size={18} className="text-cyan-400" />
          <span>Chennai, Tamil Nadu, India</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="mailto:imsvishnu16@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-all transform hover:scale-105 border border-cyan-400"
          >
            <Mail size={20} />
            Contact Me
          </a>
          <a
            href="https://www.linkedin.com/in/imvishz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg transition-all transform hover:scale-105 border border-blue-400"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
        </div>

        <button
          onClick={() => scrollToSection("about")}
          className="animate-bounce text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <ChevronDown size={40} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
