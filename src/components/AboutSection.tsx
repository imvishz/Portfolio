import React from "react";
import { Award, Users, Rocket } from "lucide-react";

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10"
    >
      <div className="max-w-7xl w-full">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hud-text">
          &lt; About Me /&gt;
        </h2>

        {/* Summary Paragraph on Top */}
        <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all mb-12">
          <p className="text-lg text-gray-300 leading-relaxed text-center">
            Results-oriented Frontend Developer with over 7+ years of experience
            building scalable and responsive web applications. Expertise in
            Angular (v4–v14) and modern frontend technologies in fintech and
            ecommerce domains. Proven track record of delivering user-friendly
            solutions, collaborating with cross-functional teams, and adhering
            to Agile methodologies.
          </p>
        </div>

        {/* Info Cards Below */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
            <Award className="w-12 h-12 text-cyan-400 mb-4 animate-pulse" />
            <h3 className="text-xl font-bold mb-2 text-gray-100">7+ Years</h3>
            <p className="text-gray-400">Professional Experience</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
            <Users className="w-12 h-12 text-cyan-400 mb-4 animate-pulse" />
            <h3 className="text-xl font-bold mb-2 text-gray-100">
              Team Leadership
            </h3>
            <p className="text-gray-400">Led & Trained Developers</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
            <Rocket className="w-12 h-12 text-cyan-400 mb-4 animate-pulse" />
            <h3 className="text-xl font-bold mb-2 text-gray-100">
              Fintech & E-commerce
            </h3>
            <p className="text-gray-400">Domain Expertise</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
