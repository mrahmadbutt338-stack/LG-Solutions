'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    description: 'Stunning, high-performance websites and web applications built with React, Next.js, and Node.js.',
    features: ['Custom Web Apps', 'E-Commerce', 'CMS & Portals', 'API Integration'],
    tech: 'React · Next.js · Node.js · PostgreSQL',
    slug: 'web-development',
    color: '#4a9eff',
  },
  {
    icon: '📱',
    title: 'App Development',
    description: 'Cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.',
    features: ['iOS Apps', 'Android Apps', 'React Native', 'App Store Deploy'],
    tech: 'React Native · Flutter · Swift · Kotlin',
    slug: 'app-development',
    color: '#7c5cbf',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    description: 'Intelligent automation solutions powered by the latest LLMs, chatbots, and AI agents.',
    features: ['Custom Chatbots', 'LLM Integration', 'AI Agents', 'Workflow Automation'],
    tech: 'OpenAI · LangChain · Python · FastAPI',
    slug: 'ai-automation',
    color: '#00c896',
  },
  {
    icon: '📣',
    title: 'Social Media',
    description: 'Strategic social media management that builds your brand and drives real engagement.',
    features: ['Content Strategy', 'Post Design', 'Paid Ads', 'Community Growth'],
    tech: 'Instagram · Facebook · LinkedIn · X',
    slug: 'social-media',
    color: '#ff6b6b',
  },
  {
    icon: '☁️',
    title: 'SAAS Development',
    description: 'Scalable, multi-tenant SAAS platforms with subscription billing and admin dashboards.',
    features: ['Multi-Tenant Arch', 'Stripe Billing', 'Cloud Deploy', 'Admin Panel'],
    tech: 'Next.js · PostgreSQL · Redis · AWS',
    slug: 'saas-development',
    color: '#fdbe33',
  },
  {
    icon: '📈',
    title: 'Digital Strategy',
    description: 'Data-driven SEO and digital marketing strategies that put you at the top of Google.',
    features: ['SEO Audit', 'Keyword Research', 'Google Ads', 'Analytics Setup'],
    tech: 'SEMrush · Ahrefs · GA4 · Search Console',
    slug: 'digital-strategy',
    color: '#ff9f43',
  },
];

export default function Services() {
  return (
    <section className="section-padding relative" style={{ background: '#232322' }}>
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)',
        }}
      />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          badge="What We Do"
          title="Premium"
          titleAccent="Services"
          subtitle="From concept to launch, we deliver end-to-end digital solutions that transform businesses and drive measurable results."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link href="/services" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-10 py-4">
            Explore All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg) translateY(-8px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      className="glass rounded-2xl p-8 gold-glow-hover group transition-all duration-500"
      style={{
        border: '1px solid rgba(212,175,55,0.1)',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 transition-transform duration-300 group-hover:scale-110"
        style={{
          background: `linear-gradient(135deg, ${service.color}22, ${service.color}11)`,
          border: `1px solid ${service.color}33`,
        }}>
        {service.icon}
      </div>

      {/* Content */}
      <h3 className="font-inter font-bold text-white text-lg mb-3 tracking-tight uppercase tracking-wider">{service.title}</h3>
      <p className="font-inter text-accent-mid text-sm leading-relaxed mb-5 opacity-70">{service.description}</p>

      {/* Features */}
      <ul className="space-y-2 mb-5">
        {service.features.map((f, j) => (
          <li key={j} className="flex items-center gap-2 text-[11px] font-inter text-accent-mid opacity-80">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#d4af37' }} />
            {f}
          </li>
        ))}
      </ul>

      {/* Tech stack */}
      <p className="text-[9px] font-inter font-bold tracking-[0.2em] text-accent-dark uppercase border-t border-gold-dark/10 pt-4 mb-5 opacity-60">
        {service.tech}
      </p>

      {/* CTA */}
      <Link
        href={`/services/${service.slug}`}
        className="flex items-center gap-2 text-[10px] font-inter font-bold tracking-widest text-gold-dark hover:text-gold-light transition-colors group/link uppercase"
      >
        Learn More
        <ArrowRight size={12} className="transition-transform group-hover/link:translate-x-1" />
      </Link>

      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at center, ${service.color}08, transparent)` }}
      />
    </div>
  );
}
