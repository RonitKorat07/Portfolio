import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../common/Button';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import developerIllustration from '../../assets/developer-illustration-3d.png';

export function Hero() {
  return (
    <Section id="home" className="pt-20 pb-12 lg:pt-24 lg:pb-20 overflow-hidden relative flex items-center min-h-[70vh]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full max-w-6xl mx-auto px-4">
        {/* Left Column */}
        <div className="flex flex-col gap-5 text-center lg:text-left animate-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 w-fit mx-auto lg:mx-0 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new projects
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-text leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Ronit Korat</span>
            <br />
            <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-text/70 mt-1 block">Full Stack Developer</span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-text/60 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            I build modern, scalable web applications using modern technologies like React, Node.js, Express, and MongoDB. I focus on creating clean, responsive, and user-friendly digital experiences.
          </p>

          <div className="flex flex-wrap items-center gap-5 justify-center lg:justify-start pt-2">
            <div className="flex items-center gap-4">
              <a href="/R_resume-2.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2 h-11 px-7 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all font-semibold">
                  <Download className="w-4 h-4" />
                  Download CV
                </Button>
              </a>
              
              <div className="flex items-center gap-3 ml-1 border-l border-border pl-4">
                <a 
                  href="https://github.com/RonitKorat07/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2.5 bg-card border border-border rounded-lg text-text/50 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                  title="GitHub Profile"
                >
                  <Github className="w-4.5 h-4.5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/ronit-korat-b826b0250/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2.5 bg-card border border-border rounded-lg text-text/50 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Developer Illustration */}
        <div className="relative mx-auto w-full max-w-[450px] flex justify-center items-center animate-in slide-in-from-right duration-700">
          <div className="relative w-full flex justify-center mt-8 lg:mt-0">
            <img 
              src={developerIllustration} 
              alt="Ronit Korat - Full Stack Developer" 
              className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[450px] object-contain transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
