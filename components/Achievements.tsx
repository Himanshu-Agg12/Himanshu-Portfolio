import React from 'react';
import { Trophy, Award, Star } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../constants';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Education Column */}
          <div>
             <div className="flex items-center mb-10">
                <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500 mr-4 border border-emerald-500/20">
                    <Award size={28} />
                </div>
                <h3 className="text-3xl font-bold text-slate-100">Education</h3>
             </div>
             
             <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Award size={100} />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">{EDUCATION.university}</h4>
                <p className="text-emerald-400 font-medium text-lg mb-4">{EDUCATION.degree}</p>
                <div className="inline-block px-3 py-1 rounded bg-slate-800 text-slate-300 font-mono text-sm">
                    {EDUCATION.period}
                </div>
             </div>
          </div>

          {/* Achievements Column */}
          <div>
             <div className="flex items-center mb-10">
                <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500 mr-4 border border-emerald-500/20">
                    <Trophy size={28} />
                </div>
                <h3 className="text-3xl font-bold text-slate-100">Achievements</h3>
             </div>
             
             <div className="space-y-4">
                {ACHIEVEMENTS.map((item, index) => (
                    <div key={index} className="bg-slate-900/50 border border-slate-800 p-5 rounded-xl flex items-center hover:border-emerald-500/40 hover:bg-slate-800/80 transition-all duration-300 group">
                        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-slate-950 text-yellow-500 font-bold text-lg border border-slate-800 group-hover:border-yellow-500/50 transition-colors mr-5 shadow-inner">
                           {index === 0 ? <Trophy size={20}/> : index + 1}
                        </div>
                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <h4 className="font-bold text-lg text-slate-200 group-hover:text-emerald-400 transition-colors">{item.title}</h4>
                                {item.rank && <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-semibold">{item.rank}</span>}
                            </div>
                            <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                        </div>
                    </div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};