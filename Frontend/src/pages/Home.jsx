import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/portfolio/Hero';
import { Skills } from '../components/portfolio/Skills';
import { Projects } from '../components/portfolio/Projects';
import { Contact } from '../components/portfolio/Contact';

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary">
      <Navbar />
      
      <main className="flex flex-col w-full">
        <Hero />
        <hr className="border-t border-border/50 max-w-7xl mx-auto w-full" />
        <Skills />
        <hr className="border-t border-border/50 max-w-7xl mx-auto w-full" />
        <Projects />
        <hr className="border-t border-border/50 max-w-7xl mx-auto w-full" />
        <Contact />
      </main>

      <hr className="border-t border-border/50 max-w-7xl mx-auto w-full" />
      <Footer />
    </div>
  );
}
