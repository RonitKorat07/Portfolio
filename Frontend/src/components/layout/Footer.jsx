import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row border-t border-border/20 pt-8">
          <p className="text-xs text-text/40">
            © {new Date().getFullYear()} Ronit Korat. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a 
              href="https://github.com/RonitKorat07/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text/40 hover:text-primary transition-all duration-300"
            >
              <span className="sr-only">GitHub</span>
              <Github className="h-4.5 w-4.5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/ronit-korat-b826b0250/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text/40 hover:text-primary transition-all duration-300"
            >
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
