import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CardShuffler = () => {
  const container = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.shuffler-card', {
        y: "-=10",
        rotation: "random(-5, 5)",
        duration: 1.5,
        stagger: 0.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }, container);
    return () => ctx.revert();
  }, []);
  
  return (
    <div ref={container} className="relative w-full h-48 flex items-center justify-center">
      {[...Array(3)].map((_, i) => (
        <div 
          key={i} 
          className="shuffler-card absolute w-40 h-28 rounded-[1.5rem] border border-plasma/40 bg-deep-vacuum/80 backdrop-blur-md shadow-xl flex items-center justify-center p-4"
          style={{ 
            zIndex: 3 - i,
            transform: `translateY(${i * 8}px) scale(${1 - i * 0.05})`,
          }}
        >
          <div className="w-full h-full border border-dashed border-plasma/20 rounded-xl flex items-center justify-center">
             <span className="font-mono text-xs text-plasma/60">Module {i+1}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const TelemetryTypewriter = () => {
  const [text, setText] = useState('');
  
  useEffect(() => {
    const lines = [
      "> sys.bottlenecks.detect()",
      "[!] 3 issues found",
      "> sys.optimize(force=True)",
      "[OK] Flow maximized"
    ];
    let currentLine = 0;
    let currentChar = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const line = lines[currentLine];
      
      if (!isDeleting) {
        setText(line.substring(0, currentChar + 1));
        currentChar++;
        if (currentChar === line.length) {
          isDeleting = true;
          timeoutId = setTimeout(type, 1500);
          return;
        }
      } else {
        setText(line.substring(0, currentChar - 1));
        currentChar--;
        if (currentChar === 0) {
          isDeleting = false;
          currentLine = (currentLine + 1) % lines.length;
          timeoutId = setTimeout(type, 500);
          return;
        }
      }
      timeoutId = setTimeout(type, isDeleting ? 30 : 60);
    };
    
    timeoutId = setTimeout(type, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="w-full h-48 bg-graphite rounded-[2rem] p-6 flex flex-col items-start justify-start border border-ghost/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-plasma/10 to-transparent"></div>
      <Terminal className="w-5 h-5 text-plasma/70 mb-4" />
      <div className="font-mono text-sm text-ghost/90 text-left whitespace-pre-wrap h-full w-full">
        {text}<span className="animate-pulse bg-plasma w-2 h-4 inline-block ml-1 align-middle"></span>
      </div>
    </div>
  );
};

const ProtocolScheduler = () => {
  const container = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.scheduler-bar', {
        height: () => `${Math.random() * 80 + 20}%`,
        duration: 0.8,
        stagger: 0.1,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut"
      });
      gsap.to('.cursor-mover', {
        x: 120,
        y: 60,
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="w-full h-48 bg-graphite rounded-[2rem] p-6 border border-ghost/5 relative flex items-end justify-between gap-2 overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="w-full bg-deep-vacuum rounded-t-md relative h-full flex items-end">
           <div className="scheduler-bar w-full bg-plasma/40 rounded-t-md absolute bottom-0"></div>
        </div>
      ))}
      <div className="cursor-mover absolute top-4 left-4 z-10 drop-shadow-lg">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.5 3.5L19.5 10.5L12 13L10 20.5L5.5 3.5Z" fill="#F0EFF4" stroke="#7B61FF" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
};

export default function Features() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={containerRef} className="py-32 w-full max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <p className="font-mono text-plasma text-sm tracking-widest uppercase mb-4">
          [ 01. Enfoque ]
        </p>
        <h2 className="text-4xl md:text-6xl font-sans font-bold text-ghost">
          Propuestas de Valor
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="feature-card bg-deep-vacuum border border-ghost/5 rounded-[3rem] p-8 hover:bg-graphite transition-colors duration-500 group">
          <div className="mb-8">
            <CardShuffler />
          </div>
          <h3 className="text-2xl font-bold font-sans text-ghost mb-4 group-hover:text-plasma transition-colors">
            Escalar sin invertir de forma exagerada
          </h3>
          <p className="text-ghost/60 font-serif italic text-xl">
            Sistemas modulares que crecen contigo sin disparar tus costes operativos.
          </p>
        </div>

        <div className="feature-card bg-deep-vacuum border border-ghost/5 rounded-[3rem] p-8 hover:bg-graphite transition-colors duration-500 group">
          <div className="mb-8">
            <TelemetryTypewriter />
          </div>
          <h3 className="text-2xl font-bold font-sans text-ghost mb-4 group-hover:text-plasma transition-colors">
            Eliminar cuellos de botella
          </h3>
          <p className="text-ghost/60 font-serif italic text-xl">
            Flujos de trabajo despejados usando agentes autónomos y decisiones en tiempo real.
          </p>
        </div>

        <div className="feature-card bg-deep-vacuum border border-ghost/5 rounded-[3rem] p-8 hover:bg-graphite transition-colors duration-500 group">
          <div className="mb-8">
            <ProtocolScheduler />
          </div>
          <h3 className="text-2xl font-bold font-sans text-ghost mb-4 group-hover:text-plasma transition-colors">
            Duplicar la eficiencia
          </h3>
          <p className="text-ghost/60 font-serif italic text-xl">
            Ejecución paralela y precisión algorítmica. Tu equipo rinde el doble en la mitad de tiempo.
          </p>
        </div>
      </div>
    </section>
  );
}
