import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Global ScrollTrigger refresh
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
