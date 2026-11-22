import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text-line', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.2
      });
      
      gsap.from('.hero-btn', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 1.2
      });
      
      gsap.to('.hero-bg-glow', {
        scale: 1.1,
        opacity: 0.3,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" 
          alt="Neon abstract" 
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-vacuum/10 via-deep-vacuum/70 to-deep-vacuum"></div>
        <div className="hero-bg-glow absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-plasma/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center mt-20">
        <div className="overflow-hidden mb-4">
          <h1 className="hero-text-line text-5xl md:text-[7rem] font-bold tracking-tighter text-ghost leading-[1]">
            <span className="block">Escala el Sistema.</span>
          </h1>
        </div>
        
        <div className="overflow-hidden mb-12">
          <h2 className="hero-text-line text-3xl md:text-6xl font-serif italic text-ghost/70 font-light mt-2">
            Rompe el límite humano.
          </h2>
        </div>

        <div className="hero-btn">
          <a href="#contacto" className="btn-magnetic px-10 py-5 text-lg">
            <span className="label">Agendar una reunión</span>
          </a>
        </div>
      </div>
    </section>
  );
}
