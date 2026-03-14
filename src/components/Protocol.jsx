import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Zap, Dna } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    title: "Mapeo Celular",
    desc: "Ingresamos al flujo de valor y secuenciamos los cuellos de botella mediante análisis algorítmico profundo.",
    icon: Dna
  },
  {
    title: "Síntesis Artificial",
    desc: "Integramos agentes sintéticos y micro-automatizaciones en tu estructura existente sin interrumpir la operación.",
    icon: Cpu
  },
  {
    title: "Expansión Radial",
    desc: "Los sistemas ejecutan. Tu empresa procesa el triple de volumen con cero contrataciones de emergencia.",
    icon: Zap
  }
];

export default function Protocol() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, index) => {
        // La tarjeta final no necesita escalar ni opacar
        if (index === cards.length - 1) return;
        
        gsap.to(card.querySelector('.card-inner'), {
          scale: 0.9,
          opacity: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top 10%',   // cuando la tarjeta se pega arriba
            end: '+=80%',       // mientras la siguiente sube
            scrub: true,
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={containerRef} className="py-24 w-full bg-deep-vacuum relative min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <p className="font-mono text-plasma text-sm tracking-widest uppercase mb-4">
          [ 03. Protocolo ]
        </p>
        <h2 className="text-4xl md:text-6xl font-sans font-bold text-ghost">
          Ejecución del Sistema
        </h2>
      </div>

      <div className="relative w-full flex flex-col items-center pb-24">
        {STAGES.map((stage, i) => (
          <div 
            key={i} 
            className="protocol-card w-full h-[80vh] flex items-center justify-center sticky top-[10vh] max-w-5xl px-4"
          >
            <div className={`card-inner w-full h-full md:h-[60vh] rounded-[3rem] border border-ghost/10 shadow-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden
                ${i === 0 ? 'bg-graphite' : i === 1 ? 'bg-[#121216]' : 'bg-[#181525]'}
            `}>
              <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none">
                <stage.icon className="w-96 h-96 text-ghost" />
              </div>
              
              <div className="flex-1 z-10 w-full">
                <div className="w-16 h-16 rounded-full border border-plasma/30 flex items-center justify-center mb-8 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-plasma/20 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
                  <span className="font-mono text-plasma font-bold">0{i+1}</span>
                </div>
                <h3 className="text-4xl font-sans font-bold text-ghost mb-6">{stage.title}</h3>
                <p className="text-xl md:text-2xl font-serif italic text-ghost/70">
                  {stage.desc}
                </p>
              </div>

              <div className="hidden md:flex flex-1 w-full h-full border border-dashed border-plasma/20 rounded-2xl items-center justify-center bg-deep-vacuum/50 backdrop-blur-sm z-10 relative group">
                 <svg className="w-full h-32 text-plasma/40" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path className="animate-pulse" d={`M0,${25 + i*5} Q25,${5-i*10} 50,25 T100,${25 + i*5}`} fill="none" stroke="currentColor" strokeWidth="2" />
                    <path className="animate-pulse" style={{ animationDelay: '0.5s' }} d={`M0,${25 - i*5} Q25,${45+i*10} 50,25 T100,${25 - i*5}`} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4"/>
                 </svg>
                 <div className="absolute inset-0 bg-gradient-to-t from-plasma/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
