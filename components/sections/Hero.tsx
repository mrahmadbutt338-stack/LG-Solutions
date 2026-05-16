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

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative"
        >
          <h1 className="font-cinzel font-black text-white mb-0 leading-none relative z-10 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            style={{ fontSize: 'clamp(3rem, 9vw, 8rem)', letterSpacing: '-0.02em' }}>
            LOGITRIX
          </h1>
          <h1 className="font-cinzel font-bold mb-6 leading-none relative z-10"
            style={{
              fontSize: 'clamp(1.5rem, 5.5vw, 5rem)',
              letterSpacing: '0.35em',
              background: 'linear-gradient(to right, #b8860b 0%, #ffd700 30%, #fff 50%, #ffd700 70%, #d4af37 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(212,175,55,0.4)',
              animation: 'shine 5s linear infinite'
            }}>
            SOLUTIONS
          </h1>
        </motion.div>

        {/* Tagline with typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-rajdhani text-xl md:text-2xl text-accent-mid mb-8 h-8 flex items-center justify-center gap-2"
        >
          <span className="text-green-500 opacity-70">$&gt;</span> <TypewriterText texts={TAGLINES} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-rajdhani text-accent-dark text-base md:text-lg max-w-xl mb-12 leading-relaxed"
        >
          Pakistan&apos;s premium digital agency. We engineer cutting-edge web apps, robust mobile architectures, and intelligent AI-driven automations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center gap-6 mb-20"
        >
          <Link href="/contact" className="btn-gold text-sm px-10 py-4 flex items-center gap-3 group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">Initialize Project <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
          </Link>
          <Link href="/portfolio" className="btn-outline-gold text-sm px-10 py-4 group hover:bg-[rgba(212,175,55,0.05)] transition-colors">
            Access Portfolio
          </Link>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 relative before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-[rgba(212,175,55,0.1)] before:to-transparent before:h-[1px] before:-top-8"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="font-cinzel font-black text-4xl md:text-5xl mb-2 drop-shadow-[0_0_15px_rgba(255,215,0,0.3)] transition-transform group-hover:scale-110" style={{ color: '#ffd700' }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-rajdhani text-[11px] tracking-[0.2em] text-accent-dark uppercase group-hover:text-accent-mid transition-colors">{stat.label}</div>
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
