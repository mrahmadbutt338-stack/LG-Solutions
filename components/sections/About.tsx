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
                  <Image
                    src="/logo.png"
                    alt="Logitrix Solutions"
                    width={128}
                    height={128}
                    className="relative z-10 antigravity"
                    style={{ filter: 'drop-shadow(0 0 40px rgba(255,215,0,0.4))' }}
                  />
                </div>
                <h3 className="font-cinzel font-bold text-white text-xl mb-2">Logitrix Solutions</h3>
                <p className="font-rajdhani text-accent-mid text-sm italic">&ldquo;We Build. We Automate. We Scale.&rdquo;</p>

                {/* Stats inline */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gold-dark/10">
                  {[['50+', 'Projects'], ['30+', 'Clients'], ['5⭐', 'Rating']].map(([val, label]) => (
                    <div key={label} className="text-center">
                      <div className="font-cinzel font-bold text-xl mb-0.5" style={{ color: '#ffd700' }}>{val}</div>
                      <div className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge cards */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-3 antigravity"
                style={{ border: '1px solid rgba(212,175,55,0.2)', animationDelay: '1s' }}>
                <div className="text-lg mb-0.5">🚀</div>
                <div className="font-cinzel text-[10px] text-white">SAAS-First</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 antigravity"
                style={{ border: '1px solid rgba(212,175,55,0.2)', animationDelay: '2s' }}>
                <div className="text-lg mb-0.5">🤖</div>
                <div className="font-cinzel text-[10px] text-white">AI-Powered</div>
              </div>
            </div>

            {/* Tech stack marquee */}
            <div className="mt-10 overflow-hidden">
              <p className="font-rajdhani text-[10px] tracking-[0.3em] text-accent-dark uppercase mb-4 text-center">Tech We Master</p>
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
              <span className="font-rajdhani text-xs tracking-[0.4em] uppercase text-gold-dark">Who We Are</span>
            </div>

            <h2 className="font-cinzel font-bold text-white mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              Pakistan&apos;s Most <span className="gold-text">Trusted</span> Digital Agency
            </h2>

            <p className="font-rajdhani text-accent-mid leading-relaxed mb-6">
              Logitrix Solutions is a premium SAAS-based digital agency transforming businesses through cutting-edge technology. We specialize in web development, mobile apps, AI automation, and comprehensive digital strategies.
            </p>
            <p className="font-rajdhani text-accent-mid leading-relaxed mb-8">
              Our team of expert developers, designers, and strategists combine creativity with technical excellence to deliver solutions that don&apos;t just look great — they perform exceptionally and scale seamlessly.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {values.map((v, i) => (
                <div key={i} className="glass rounded-xl p-4"
                  style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                  <div className="text-xl mb-2">{v.icon}</div>
                  <div className="font-cinzel text-white text-sm font-bold mb-1">{v.title}</div>
                  <div className="font-rajdhani text-accent-dark text-xs">{v.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link href="/about" className="btn-gold inline-flex items-center gap-2 text-sm">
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
