import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">Technical <span className="text-emerald-500">Arsenal</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The tools and technologies I use to engineer scalable, resilient solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/40 hover:bg-slate-900/60 transition-all duration-300 group">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-slate-950 rounded-xl text-emerald-500 border border-slate-800 group-hover:border-emerald-500/50 group-hover:scale-110 transition-all duration-300 mr-4 shadow-lg">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-emerald-400 transition-colors">{category.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 bg-slate-800/50 text-slate-300 text-sm rounded-lg border border-slate-700/50 font-medium hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/30 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};