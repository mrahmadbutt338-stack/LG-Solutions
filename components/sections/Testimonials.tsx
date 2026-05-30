'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const testimonials = [
  {
    name: 'Ahmed Raza',
    role: 'CEO',
    company: 'TechVenture PK',
    rating: 5,
    content: 'Logitrix Solutions transformed our entire digital presence. Their SAAS platform is absolutely world-class. The team\'s attention to detail and technical expertise is unmatched in Pakistan.',
    avatar: '👨‍💼',
    service: 'SAAS Development',
  },
  {
    name: 'Sara Malik',
    role: 'Founder',
    company: 'HealthBridge',
    rating: 5,
    content: 'The AI chatbot they built for us reduced our customer support load by 85%. Incredible results in just 6 weeks. The team was professional, responsive, and delivered beyond expectations.',
    avatar: '👩‍⚕️',
    service: 'AI Automation',
  },
  {
    name: 'Usman Ali',
    role: 'Marketing Director',
    company: 'RetailMax',
    rating: 5,
    content: 'Our social media following grew 400% in just 3 months. Logitrix\'s content strategy and execution is top-tier. ROI has been exceptional — best investment we\'ve made.',
    avatar: '👨‍💻',
    service: 'Social Media',
  },
  {
    name: 'Fatima Khan',
    role: 'CTO',
    company: 'FinTech Solutions',
    rating: 5,
    content: 'The web application they built handles millions in transactions daily with zero downtime. Their code quality, architecture decisions, and deployment process are enterprise-grade.',
    avatar: '👩‍💻',
    service: 'Web Development',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="section-padding relative overflow-hidden" style={{ background: '#1a1a18' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.03) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Success Stories"
          title="What Our"
          titleAccent="Clients Say"
          subtitle="Real results for real businesses. See why companies trust Logitrix Solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-8 flex flex-col relative group hover:border-gold-light/30 transition-all duration-500"
              style={{ border: '1px solid rgba(212,175,55,0.1)', background: 'rgba(255,255,255,0.02)' }}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-8 font-serif text-5xl opacity-10 group-hover:opacity-20 transition-opacity text-gold-light">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="#ffd700" style={{ color: '#ffd700' }} />
                ))}
              </div>

              {/* Content */}
              <p className="font-inter text-accent-mid text-sm leading-relaxed mb-8 flex-grow opacity-90 italic">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-inner"
                  style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.2)' }}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-inter font-bold text-white text-sm">{t.name}</p>
                  <p className="font-inter text-accent-dark text-[11px] font-medium uppercase tracking-wider">
                    {t.role} • {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
