'use client';

import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroCanvas = dynamic(() => import('@/components/3d/HeroCanvas'), {
  ssr: false,
  loading: () => null,
});


const TAGLINES = [
  'We Build. We Automate. We Scale.',
  'Premium SAAS Solutions for Modern Businesses.',
  'AI-Powered Digital Experiences.',
  'From Pakistan to the World.',
];

function TypewriterText({ texts }: { texts: string[] }) {
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = texts[textIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < target.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 60);
    } else if (!deleting && charIndex === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 30);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setTextIndex((i) => (i + 1) % texts.length);
    }

    setCurrentText(target.slice(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex, texts]);

  return (
    <span>
      {currentText}
      <span className="animate-pulse" style={{ color: '#ffd700' }}>|</span>
    </span>
  );
}

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = value / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 30, suffix: '+', label: 'Happy Clients' },
  { value: 6, suffix: '', label: 'Core Services' },
  { value: 24, suffix: '/7', label: 'Support' },
];

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '100vh', background: '#0d0d0c' }}>
      {/* 3D Canvas Background - Desktop only to save mobile performance */}
      {isDesktop && (
        <div className="absolute inset-0 z-0">
          <HeroCanvas />
        </div>
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(ellipse at center, rgba(13,13,12,0.3) 0%, rgba(13,13,12,0.8) 80%, #0d0d0c 100%)' }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[2]"
        style={{ background: 'linear-gradient(to top, #0d0d0c, transparent)' }}
      />

      {/* Tech Grid overlay */}
      <div className="absolute inset-0 z-[1] opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.15) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6"
        style={{ minHeight: '100vh', paddingTop: '140px', paddingBottom: '80px' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 relative group cursor-default"
          style={{
            background: 'rgba(212,175,55,0.05)',
            border: '1px solid rgba(212,175,55,0.4)',
            boxShadow: '0 0 20px rgba(212,175,55,0.1) inset'
          }}
        >
          <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.2)] to-transparent -skew-x-12 animate-[shimmer_2s_infinite]" />
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
          <span className="font-rajdhani text-xs tracking-[0.3em] text-accent-mid uppercase">System Online • Ready for Projects</span>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 relative group cursor-default overflow-hidden"
          style={{
            background: 'rgba(212,175,55,0.03)',
            border: '1px solid rgba(212,175,55,0.2)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
          <span className="font-inter text-[10px] tracking-[0.2em] text-accent-mid uppercase font-semibold">Ready for New Projects</span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative mb-6"
        >
          <h1 className="font-inter font-bold text-white leading-[1.2] tracking-tight"
            style={{ 
              fontSize: 'clamp(2rem, 6vw, 4.5rem)',
              background: 'linear-gradient(to bottom, #fff 50%, rgba(255,255,255,0.8) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
            LOGITRIX SOLUTIONS
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-dark/40 to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Tagline with typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-inter text-base md:text-lg text-gold-light/90 mb-8 h-8 flex items-center justify-center gap-2 font-semibold tracking-wide"
        >
          <TypewriterText texts={TAGLINES} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-inter text-accent-mid text-base md:text-lg max-w-2xl mb-12 leading-relaxed opacity-70 font-medium"
        >
          We engineer cutting-edge web apps, robust mobile architectures, and intelligent AI-driven automations. Pakistan&apos;s premium digital agency for modern brands.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-24"
        >
          <Link href="/contact" className="btn-gold text-[12px] px-12 py-4 flex items-center gap-3 group relative overflow-hidden font-bold tracking-widest shadow-[0_10px_30px_rgba(212,175,55,0.15)]">
            INITIALIZE PROJECT <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/portfolio" className="btn-outline-gold text-[12px] px-12 py-4 font-bold tracking-widest hover:bg-white/5 transition-all border-white/10 text-white backdrop-blur-sm">
            OUR PORTFOLIO
          </Link>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16 relative pt-12 border-t border-white/5 w-full max-w-5xl"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center group flex-1 min-w-[120px] relative">
              {i !== 0 && <div className="hidden md:block absolute left-[-32px] top-1/2 -translate-y-1/2 h-8 w-[1px] bg-white/5" />}
              <div className="font-inter font-bold text-3xl md:text-4xl mb-1 transition-transform group-hover:scale-105" style={{ color: '#ffd700' }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-inter text-[9px] tracking-[0.25em] text-accent-dark uppercase font-bold opacity-60 group-hover:opacity-100 transition-opacity">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-rajdhani text-[10px] tracking-[0.4em] text-accent-dark uppercase">Scroll Down</span>
            <ChevronDown size={18} className="text-accent-mid opacity-70" />
          </motion.div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
      `}} />
    </section>
  );
}
