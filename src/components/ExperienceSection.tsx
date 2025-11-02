import { Building2, Calendar } from 'lucide-react';
import { experiences } from '../data/experiences';

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-4 py-20 bg-slate-900/30 relative z-10">
      <div className="max-w-7xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hud-text">
          &lt; Experience /&gt;
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-500 transition-all transform hover:scale-105 hover:shadow-cyan-500/50 hover:shadow-lg flex flex-col"
            >
              <div className="mb-4">
                <div className="flex items-start gap-2 mb-2">
                  <Building2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <h3 className="text-xl font-bold text-cyan-400 leading-tight">{exp.title}</h3>
                </div>
                <p className="text-lg text-gray-300 mb-2">{exp.company}</p>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>
              </div>
              <ul className="space-y-2 flex-grow">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-cyan-400 mt-1 flex-shrink-0">▹</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;