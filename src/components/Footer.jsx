import React from 'react';
import { Sparkles, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#05050A] rounded-t-[3rem] mt-32 pt-32 pb-12 px-6 border-t border-ghost/5 overflow-hidden flex flex-col items-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-plasma/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl w-full text-center mb-24 relative z-10">
        <h2 className="text-5xl md:text-7xl font-sans font-bold text-ghost mb-8 tracking-tighter">
          Inicia la Secuencia.
        </h2>
        <p className="text-xl md:text-2xl font-serif italic text-ghost/60 mb-12">
          Delega la fricción. Escala el valor.
        </p>
        <a href="#contacto" className="btn-magnetic px-12 py-6 text-xl">
          <span className="label">Agendar Reunión</span>
        </a>
      </div>

      <div className="w-full max-w-7xl mx-auto border-t border-ghost/10 pt-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-2 text-ghost opacity-80 cursor-default">
          <Sparkles className="w-5 h-5 text-plasma" />
          <span className="font-sans font-bold tracking-tight text-lg">IMPERIUM</span>
        </div>
        
        <div className="flex items-center gap-4 font-mono text-xs md:text-sm text-ghost/50">
          <div className="flex items-center gap-2 bg-ghost/5 px-4 py-2 rounded-full border border-ghost/10">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
             </span>
             <span>SYS.STATUS: ONLINE</span>
          </div>
          <div className="flex items-center gap-2 bg-ghost/5 px-4 py-2 rounded-full border border-ghost/10">
             <Terminal className="w-4 h-4" />
             <span>V 1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
