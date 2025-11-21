
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { PERSONAL_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-emerald-500 selection:text-white overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      
      <footer className="bg-slate-950 py-8 border-t border-slate-900 text-center">
        <p className="text-slate-500 text-sm font-mono">
          <span className="text-emerald-500">&lt;</span>
          Designed & Built by <span className="text-slate-300">{PERSONAL_INFO.name}</span>
          <span className="text-emerald-500"> /&gt;</span>
        </p>
        <p className="text-slate-700 text-xs mt-2">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
