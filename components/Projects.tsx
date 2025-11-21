import React from 'react';
import { Github, ExternalLink, FolderGit2, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">Featured <span className="text-emerald-500">Projects</span></h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <div key={index} className="group bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/40 transition-all duration-300 flex flex-col">
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                     <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
                        <FolderGit2 size={24}/>
                     </div>
                     <h3 className="text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                  </div>
                  <div className="flex gap-3">
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                        <Github size={20} />
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="text-slate-300 mb-8 text-base leading-relaxed border-l-2 border-slate-800 pl-4">
                  {project.description}
                </p>

                <div className="mb-8">
                    <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-3">Key Contributions</h4>
                    <ul className="space-y-2">
                        {project.features.map((f, i) => (
                            <li key={i} className="flex items-start text-sm text-slate-400">
                                <span className="mr-2 text-emerald-500 mt-1">▹</span>
                                {f}
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
              
              <div className="bg-slate-900/50 px-8 py-4 border-t border-slate-800 flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-mono font-medium text-emerald-400/80 px-2 py-1 rounded bg-emerald-500/5">
                      #{tech}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};