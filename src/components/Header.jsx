import React, { useEffect, useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 flex flex-col items-center w-full ${scrolled ? 'pt-4' : 'pt-8'}`}>
      <div className={`w-full max-w-7xl mx-auto px-6 transition-all duration-500 ease-out flex items-center justify-between ${
          scrolled 
          ? 'bg-deep-vacuum/70 backdrop-blur-xl border border-ghost/10 py-3 rounded-[3rem] shadow-2xl shadow-plasma/5' 
          : 'bg-transparent py-4'
        }`}
      >
        <div className="flex items-center gap-2 text-ghost group cursor-pointer">
          <div className="relative w-10 h-10 rounded-full bg-plasma/10 flex items-center justify-center border border-plasma/30 overflow-hidden">
             <div className="absolute inset-0 bg-plasma opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
             <Sparkles className="w-5 h-5 text-plasma group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight transition-colors duration-300 group-hover:text-plasma">
            IMPERIUM
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-mono tracking-wide absolute left-1/2 -translate-x-1/2">
          <a href="#features" className="text-ghost/70 hover:text-plasma transition-colors duration-300">01. Enfoque</a>
          <a href="#philosophy" className="text-ghost/70 hover:text-plasma transition-colors duration-300">02. Filosofía</a>
          <a href="#protocol" className="text-ghost/70 hover:text-plasma transition-colors duration-300">03. Protocolo</a>
        </nav>

        <div className="hidden md:block">
          <a href="#contacto" className="btn-magnetic px-6 py-2.5 text-sm">
            <span className="label">Agendar Reunión</span>
          </a>
        </div>

        <button 
          className="md:hidden text-ghost/70 hover:text-ghost transition-colors p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden w-full px-6 mt-3">
          <nav className="flex flex-col gap-5 bg-deep-vacuum/95 backdrop-blur-xl border border-ghost/10 rounded-[2rem] p-6 font-mono text-sm tracking-wide shadow-2xl">
            <a href="#features" onClick={closeMenu} className="text-ghost/70 hover:text-plasma transition-colors duration-300">01. Enfoque</a>
            <a href="#philosophy" onClick={closeMenu} className="text-ghost/70 hover:text-plasma transition-colors duration-300">02. Filosofía</a>
            <a href="#protocol" onClick={closeMenu} className="text-ghost/70 hover:text-plasma transition-colors duration-300">03. Protocolo</a>
            <a href="#contacto" onClick={closeMenu} className="btn-magnetic px-6 py-3 text-sm font-sans">
              <span className="label">Agendar Reunión</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
