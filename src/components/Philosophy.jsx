import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.philosophy-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      const lines = gsap.utils.toArray('.compare-line');
      lines.forEach((line) => {
        gsap.fromTo(line, 
          { opacity: 0.1, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: line,
              start: 'top 85%',
              end: 'top 50%',
              scrub: true
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={containerRef} className="relative py-48 w-full overflow-hidden bg-deep-vacuum border-t border-b border-ghost/5 my-20">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none origin-bottom">
        <div 
            className="philosophy-bg absolute -top-[50%] left-0 w-full h-[200%] opacity-10 bg-cover bg-center mix-blend-luminosity grayscale"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-deep-vacuum via-deep-vacuum/70 to-deep-vacuum"></div>
      </div>
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center">
        <p className="font-mono text-plasma text-sm tracking-widest uppercase mb-16">
          [ 02. Filosofía ]
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-12 text-left">
          <div>
             <h3 className="text-xl font-mono text-ghost/40 mb-10 pb-4 border-b border-ghost/10 uppercase tracking-wider">El Status Quo.</h3>
             <ul className="space-y-10">
               <li className="compare-line text-2xl md:text-3xl font-serif text-ghost/30 line-through decoration-plasma/50">Invertir más horas y esfuerzo humano.</li>
               <li className="compare-line text-2xl md:text-3xl font-serif text-ghost/30 line-through decoration-plasma/50">Decisiones manuales hiper-lentas.</li>
               <li className="compare-line text-2xl md:text-3xl font-serif text-ghost/30 line-through decoration-plasma/50">Procesos estancados e invisibles.</li>
             </ul>
          </div>

          <div>
             <h3 className="text-xl font-mono text-plasma mb-10 pb-4 border-b border-plasma/20 uppercase tracking-wider">La Vía Imperium.</h3>
             <ul className="space-y-10">
               <li className="compare-line text-3xl md:text-4xl font-sans font-bold text-ghost relative">
                 <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-plasma hidden md:block"></span>
                 Delegar al silicio y escalar rápido.
               </li>
               <li className="compare-line text-3xl md:text-4xl font-sans font-bold text-ghost relative">
                 <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-plasma hidden md:block"></span>
                 Sistemas autónomos en tiempo real.
               </li>
               <li className="compare-line text-3xl md:text-4xl font-sans font-bold text-ghost relative">
                 <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-plasma hidden md:block"></span>
                 Datos precisos, control absoluto.
               </li>
             </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
