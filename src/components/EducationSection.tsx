import { GraduationCap, Calendar } from 'lucide-react';

const EducationSection: React.FC = () => {
  return (
    <section id="education" className="min-h-screen flex items-center justify-center px-4 py-20 bg-slate-900/30 relative z-10">
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hud-text">
          &lt; Education /&gt;
        </h2>
        
        <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border-2 border-cyan-500/30 hover:border-cyan-500 transition-all transform hover:scale-105 hover:shadow-cyan-500/50 hover:shadow-lg">
          <div className="flex items-start gap-4">
            <GraduationCap className="w-12 h-12 text-cyan-400 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-2">Bachelor of Engineering</h3>
              <p className="text-xl text-gray-300 mb-2">Electrical & Electronics Engineering</p>
              <p className="text-lg text-gray-400 mb-2">Sathyabama University</p>
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>2013</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;