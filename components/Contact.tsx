import React from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block p-3 rounded-full bg-emerald-500/10 text-emerald-500 mb-6">
            <Mail size={32} />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">Let's Build Something Great</h2>
        
        <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg leading-relaxed">
          I am actively seeking opportunities to contribute to high-scale backend systems. 
          If you have a challenging problem to solve, I want to hear about it.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="group flex flex-col items-center p-8 bg-slate-950 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-1">
                <div className="p-4 bg-slate-900 rounded-full text-slate-400 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 mb-4 transition-colors">
                    <Mail size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-200 mb-2">Email</h3>
                <span className="text-sm text-slate-400 group-hover:text-emerald-400 transition-colors">
                    {PERSONAL_INFO.email}
                </span>
            </a>

            <div className="flex flex-col items-center p-8 bg-slate-950 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300">
                <div className="p-4 bg-slate-900 rounded-full text-slate-400 mb-4">
                    <Phone size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-200 mb-2">Phone</h3>
                <span className="text-sm text-slate-400">
                    {PERSONAL_INFO.phone}
                </span>
            </div>

            <div className="flex flex-col items-center p-8 bg-slate-950 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300">
                <div className="p-4 bg-slate-900 rounded-full text-slate-400 mb-4">
                    <MapPin size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-200 mb-2">Location</h3>
                <span className="text-sm text-slate-400">
                    {PERSONAL_INFO.location}
                </span>
            </div>
        </div>

        <a 
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center px-8 py-4 bg-emerald-500 text-slate-950 font-bold text-lg rounded-xl hover:bg-emerald-400 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/20"
        >
            <Send className="mr-2 h-5 w-5" /> Hire Me
        </a>
      </div>
    </section>
  );
};