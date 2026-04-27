import React, { useState } from 'react';
import { Section } from '../layout/Section';
import { Card } from '../common/Card';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageSquare } from 'lucide-react';
import api from '../../services/api';
import emailjs from '@emailjs/browser';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Construct data including submission time
    const submissionTime = new Date().toLocaleString();
    const submissionData = {
      ...formData,
      time: submissionTime
    };

    try {
      // 1. Existing Backend API call
      const response = await api.post('/contact/insert', submissionData);
      
      if (response.data.success) {
        // 2. EmailJS Notification (Triggered only after DB success)
        try {
          await emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            {
              name: submissionData.name,
              email: submissionData.email,
              message: submissionData.message,
              time: submissionData.time,
              to_name: "Ronit Korat"
            },
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
          );
          
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
        } catch (emailError) {
          console.error('EmailJS notification failed:', emailError);
          // Still show success because database insertion was successful
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
          // Optional: Add a subtle hint that notification might be delayed
        }
      } else {
        setStatus('error');
      }
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Database submission failed:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <Section id="contact" className="py-8 md:py-10 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          
          {/* Left Column: Content & Socials */}
          <div className="flex flex-col gap-4">
            <div className="space-y-2">
              <span className="text-primary font-semibold tracking-wider uppercase text-[9px] mb-0.5 block">Contact</span>
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-text leading-tight">
                Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Together.</span>
              </h2>
              <p className="text-xs text-text/50 max-w-sm leading-relaxed">
                I'm currently available for freelance work and full-time opportunities. 
                If you have a project that needs some creative injection, I'd love to hear from you.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a href="mailto:ronitkorat07@gmail.com" className="group flex items-center gap-3 text-text/80 hover:text-primary transition-all duration-300">
                <div className="p-3 bg-card border border-border rounded-xl group-hover:border-primary/50 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-medium text-text/40">Email Me</span>
                  <span className="text-base font-semibold">ronitkorat07@gmail.com</span>
                </div>
              </a>

              <div className="flex gap-3 pt-2">
                <a href="https://github.com/RonitKorat07/" target="_blank" rel="noopener noreferrer" 
                   className="p-3 bg-card border border-border rounded-xl text-text/60 hover:text-primary hover:border-primary/50 transition-all duration-300">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/ronit-korat-b826b0250/" target="_blank" rel="noopener noreferrer" 
                   className="p-3 bg-card border border-border rounded-xl text-text/60 hover:text-primary hover:border-primary/50 transition-all duration-300">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-card/50 border border-border p-6 rounded-2xl shadow-xl relative">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative z-10">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-text/70 ml-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="flex h-10 w-full rounded-lg border border-border bg-background/50 px-3 py-2 text-sm placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-text transition-all duration-300"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-text/70 ml-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="flex h-10 w-full rounded-lg border border-border bg-background/50 px-3 py-2 text-sm placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-text transition-all duration-300"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-text/70 ml-1">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="flex min-h-[100px] w-full rounded-lg border border-border bg-background/50 px-3 py-2 text-sm placeholder:text-text/30 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 text-text resize-none transition-all duration-300"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full h-11 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-bold text-base shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 group"
              >
                {status === 'submitting' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  'Message Sent!'
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </Section>
  );
}
