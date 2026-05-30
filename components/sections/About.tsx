'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const techStack = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'Flutter',
  'React Native', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker',
  'OpenAI', 'LangChain', 'Stripe', 'Prisma', 'GraphQL', 'Tailwind CSS',
];

const values = [
  { icon: '🎯', title: 'Results-Driven', desc: 'Every decision backed by data and measurable outcomes.' },
  { icon: '⚡', title: 'Lightning Fast', desc: 'Rapid delivery without compromising on quality.' },
  { icon: '🛡️', title: 'Enterprise Grade', desc: 'Scalable, secure, and production-ready solutions.' },
  { icon: '🤝', title: 'Client-First', desc: 'Your success is our success. Always.' },
];

export default function About() {
  return (
    <section className="section-padding relative" style={{ background: '#1a1a18' }}>
      {/* Gradient */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <div className="relative order-2 lg:order-1">
            {/* Main card */}
            <div className="relative">
              <div className="glass rounded-3xl p-10 text-center"
                style={{ border: '1px solid rgba(212,175,55,0.15)' }}>
                {/* Logo 3D */}
                <div className="relative w-36 h-36 mx-auto mb-8 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full animate-pulse"
                    style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.2), transparent)' }}
                  />
                  <div className="absolute inset-4 rounded-full"
                    style={{ border: '1px solid rgba(212,175,55,0.3)', animation: 'spin 10s linear infinite' }}
                  />
                  <img
                    src="/logo.png"
                    alt="Logitrix Logo"
                    className="w-24 h-24 object-contain relative z-10 antigravity"
                  />
                </div>
                <h3 className="font-inter font-black text-white text-xl mb-2 tracking-tight">Logitrix Solutions</h3>
                <p className="font-inter text-accent-mid text-sm italic opacity-70">&ldquo;We Build. We Automate. We Scale.&rdquo;</p>

                {/* Stats inline */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gold-dark/10">
                  {[['50+', 'Projects'], ['30+', 'Clients'], ['5⭐', 'Rating']].map(([val, label]) => (
                    <div key={label} className="text-center">
                      <div className="font-inter font-bold text-xl mb-0.5" style={{ color: '#ffd700' }}>{val}</div>
                      <div className="font-inter text-[9px] tracking-widest text-accent-dark uppercase font-bold">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge cards */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-3 antigravity"
                style={{ border: '1px solid rgba(212,175,55,0.2)', animationDelay: '1s' }}>
                <div className="text-lg mb-0.5">🚀</div>
                <div className="font-inter font-bold text-[9px] text-white uppercase tracking-wider">SAAS-First</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 antigravity"
                style={{ border: '1px solid rgba(212,175,55,0.2)', animationDelay: '2s' }}>
                <div className="text-lg mb-0.5">🤖</div>
                <div className="font-inter font-bold text-[9px] text-white uppercase tracking-wider">AI-Powered</div>
              </div>
            </div>

            {/* Tech stack marquee */}
            <div className="mt-10 overflow-hidden">
              <p className="font-inter text-[10px] tracking-[0.3em] text-accent-dark uppercase mb-4 text-center font-bold">Tech We Master</p>
              <div className="relative">
                <div className="marquee-track gap-3 flex">
                  {[...techStack, ...techStack].map((tech, i) => (
                    <span key={i} className="tag-gold whitespace-nowrap">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
              <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-gold-dark font-bold">Who We Are</span>
            </div>

            <h2 className="font-inter font-black text-white mb-6 tracking-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              Pakistan&apos;s Most <span className="gold-text">Trusted</span> Digital Agency
            </h2>

            <p className="font-inter text-accent-mid leading-relaxed mb-6 opacity-80">
              Logitrix Solutions is a premium SAAS-based digital agency founded by Madha Arif, dedicated to transforming businesses through cutting-edge technology. We specialize in web development, mobile apps, AI automation, and comprehensive digital strategies.
            </p>
            <p className="font-inter text-accent-mid leading-relaxed mb-8 opacity-80">
              Our team of expert developers, designers, and strategists combine creativity with technical excellence to deliver solutions that don&apos;t just look great — they perform exceptionally and scale seamlessly.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {values.map((v, i) => (
                <div key={i} className="glass rounded-xl p-4"
                  style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                  <div className="text-xl mb-2">{v.icon}</div>
                  <div className="font-inter text-white text-sm font-bold mb-1 uppercase tracking-tight">{v.title}</div>
                  <div className="font-inter text-accent-dark text-xs opacity-70">{v.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link href="/about-us" className="btn-gold inline-flex items-center gap-2 text-sm">
                Our Story <ArrowRight size={14} />
              </Link>
              <a href="https://wa.me/923061610701" target="_blank" rel="noopener noreferrer"
                className="btn-outline-gold text-sm">
                Talk to Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
