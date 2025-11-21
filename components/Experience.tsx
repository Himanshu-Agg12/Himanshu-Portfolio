import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../constants';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-slate-800 pb-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">Work <span className="text-emerald-500">Experience</span></h2>
            <p className="text-slate-400 max-w-xl">My professional journey in building high-performance systems.</p>
          </div>
          <div className="hidden md:block text-right">
             <div className="text-sm font-mono text-emerald-500 bg-emerald-500/10 px-4 py-2 rounded border border-emerald-500/20">
                &lt;Timeline /&gt;
             </div>
          </div>
        </div>

        <div className="space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="group relative bg-slate-950/50 border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/20">
              
              <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-6 gap-4">
                <div>
                    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{exp.role}</h3>
                    <div className="flex items-center text-emerald-500 font-semibold text-lg mt-1">
                        <Briefcase size={18} className="mr-2" />
                        {exp.company}
                    </div>
                </div>
                <div className="flex items-center px-4 py-2 rounded-full bg-slate-900 border border-slate-700 text-slate-400 text-sm font-mono whitespace-nowrap">
                  <Calendar size={14} className="mr-2" />
                  {exp.period}
                </div>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                      <ul className="space-y-4">
                        {exp.description.map((point, i) => (
                          <li key={i} className="flex items-start text-slate-300 leading-relaxed">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 mt-1 flex-shrink-0" />
                            <span dangerouslySetInnerHTML={{ 
                                // Allow bold tags in description for emphasis
                                __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>') 
                            }} />
                          </li>
                        ))}
                      </ul>
                  </div>
                  
                  <div className="lg:col-span-1">
                     <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Tech Stack</h4>
                     <div className="flex flex-wrap gap-2">
                        {exp.technologies && exp.technologies.map((tech, i) => (
                            <span key={i} className="px-3 py-1 bg-slate-900 text-emerald-400 text-xs font-mono border border-emerald-500/20 rounded hover:bg-emerald-500/10 transition-colors cursor-default">
                            {tech}
                            </span>
                        ))}
                     </div>
                  </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};