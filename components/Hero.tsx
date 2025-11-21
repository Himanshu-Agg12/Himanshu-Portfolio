
import React, { useState, useEffect, useMemo } from 'react';
import { Download, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS, RESUME_CONTENT } from '../constants';

const CODE_SNIPPET = `class BackendSystem {
  constructor() {
    this.reliability = 99.99;
    this.latency = "Low";
  }

  scale() {
    return "Handling millions of requests...";
  }
  
  optimize() {
    // Reduces resource usage by 40%
    return "Efficiency Maxed";
  }
}`;

export const Hero: React.FC = () => {
  const [displayedCode, setDisplayedCode] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');

  // Typewriter effect logic
  useEffect(() => {
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      if (currentIndex <= CODE_SNIPPET.length) {
        setDisplayedCode(CODE_SNIPPET.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(intervalId);
      }
    }, 30); // Typing speed

    return () => clearInterval(intervalId);
  }, []);

  // Generate Resume Blob
  useEffect(() => {
    const blob = new Blob([RESUME_CONTENT], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    setResumeUrl(url);
    return () => URL.revokeObjectURL(url);
  }, []);

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
  };

  // Simple syntax highlighting for the displayed code
  const highlightedCode = useMemo(() => {
    return displayedCode.split(/(\s+)/).map((part, index) => {
      if (part.match(/class|return|this|constructor/)) return <span key={index} className="text-purple-400">{part}</span>;
      if (part.match(/BackendSystem|scale|optimize/)) return <span key={index} className="text-yellow-300">{part}</span>;
      if (part.match(/".*"/)) return <span key={index} className="text-green-400">{part}</span>;
      if (part.match(/\/\/.*/)) return <span key={index} className="text-slate-500 italic">{part}</span>;
      if (part.match(/\d+/)) return <span key={index} className="text-orange-400">{part}</span>;
      return <span key={index} className="text-slate-300">{part}</span>;
    });
  }, [displayedCode]);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background decoration - Cleaned up to remove whitish noise */}
      <div className="absolute inset-0 bg-slate-950"></div>
      <div className="absolute top-0 right-0 -z-10 opacity-20 overflow-hidden w-full h-full pointer-events-none">
        <div className="absolute top-20 right-[-10%] w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[100px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-bold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 rounded-full font-mono border border-emerald-500/20 animate-fade-in-up hover:bg-emerald-500/20 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Hire
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6 tracking-tight animate-fade-in-up delay-100">
            I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]">backend systems</span> that scale.
          </h1>
          
          <h2 className="text-xl md:text-2xl text-slate-400 mb-8 font-light max-w-2xl leading-relaxed animate-fade-in-up delay-200">
            {PERSONAL_INFO.about}
          </h2>
          
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-up delay-300">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-900/80 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all border border-slate-800 hover:border-emerald-500/50 transform hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(16,185,129,0.15)] cursor-pointer relative z-20"
                  aria-label={link.name}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
            <a 
              href="#projects"
              onClick={handleScrollToProjects}
              className="group inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition-all hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:scale-105 cursor-pointer relative z-20"
            >
              View My Work <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={resumeUrl}
              download="Himanshu_Aggarwal_Resume.txt"
              className="inline-flex items-center justify-center px-8 py-4 border border-slate-700 text-base font-medium rounded-lg text-slate-300 bg-slate-900/50 hover:bg-slate-800 hover:border-emerald-500/50 transition-all hover:text-emerald-400 hover:scale-105 cursor-pointer relative z-20"
            >
              Resume <Download className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
        
        {/* Interactive Code Visual */}
        <div className="hidden lg:block flex-1 relative animate-fade-in delay-500">
             <div className="relative w-full max-w-lg mx-auto border border-slate-800 bg-slate-950 rounded-xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-500 group">
                {/* Window Controls */}
                <div className="flex gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900/50">
                    <div className="w-3 h-3 rounded-full bg-red-500/50 group-hover:bg-red-500 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50 group-hover:bg-yellow-500 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors"></div>
                    <div className="ml-auto text-xs text-slate-500 font-mono">system_core.ts</div>
                </div>
                
                {/* Code Editor Area */}
                <div className="p-6 font-mono text-sm overflow-hidden min-h-[240px]">
                    <pre className="whitespace-pre-wrap break-words leading-relaxed">
                        <code>
                            {highlightedCode}
                            <span className="animate-pulse inline-block w-2 h-4 bg-emerald-500 ml-1 align-middle"></span>
                        </code>
                    </pre>
                </div>
                
                {/* Status Bar */}
                <div className="px-4 py-1 bg-emerald-500/10 border-t border-slate-800 text-[10px] text-emerald-400 font-mono flex justify-between">
                   <span>TypeScript</span>
                   <span>All Systems Operational</span>
                </div>
             </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </section>
  );
};
