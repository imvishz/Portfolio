import React from "react";
import { skills } from "../data/skills";

const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10"
    >
      <div className="max-w-7xl w-full">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hud-text">
          &lt; Skills & Expertise /&gt;
        </h2>

        {/* Technical Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-cyan-400 text-center">
            Technical Skills
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-2 gap-y-4 justify-items-center max-w-6xl mx-auto">
            {skills.technical.map((skill, index) => (
              <div
                key={index}
                className="w-45 h-45 bg-slate-800/50 backdrop-blur-sm border-2 border-cyan-500/30 rounded-lg flex items-center justify-center text-center p-3 transition-all hover:border-cyan-400 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40"
              >
                <span className="text-sm font-semibold text-gray-200 leading-tight">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Business & Management Skills */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-8 text-cyan-400 text-center">
            Business & Management Skills
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-2 gap-y-4 justify-items-center max-w-6xl mx-auto">
            {skills.business.map((skill, index) => (
              <div
                key={index}
                className="w-45 h-45 bg-slate-800/50 backdrop-blur-sm border-2 border-blue-500/30 rounded-lg flex items-center justify-center text-center p-3 transition-all hover:border-blue-400 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40"
              >
                <span className="text-sm font-semibold text-gray-200 leading-tight">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-slate-800/50 backdrop-blur-sm p-5 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Frontend</h3>
            <p className="text-gray-300 text-sm">
              Angular (v4–v14), React, TypeScript, JavaScript, HTML, CSS, SASS,
              LESS, Bootstrap, RxJs
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-5 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">
              Backend & Databases
            </h3>
            <p className="text-gray-300 text-sm">
              Node.js, Java, Dart, MySQL, PostgreSQL, MongoDB
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-5 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">
              Tools & Methods
            </h3>
            <p className="text-gray-300 text-sm">
              Git, AWS, Flutter, Rive, Agile & Waterfall Methodologies,
              Responsive Design
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
