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
    <section className="section-padding relative" style={{ background: '#1a1a18' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 60%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Client Love"
          title="What Our"
          titleAccent="Clients Say"
          subtitle="Don't take our word for it. Here's what our clients say about working with Logitrix Solutions."
        />

        {/* Main testimonial */}
        <div className="max-w-3xl mx-auto">
          <div
            className="glass rounded-3xl p-10 md:p-14 text-center relative"
            style={{ border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 0 60px rgba(0,0,0,0.5)' }}
          >
            {/* Quote mark */}
            <div className="font-cinzel text-8xl leading-none mb-6 opacity-20"
              style={{ color: '#ffd700', lineHeight: '0.8' }}>
              &ldquo;
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={18} fill="#ffd700" style={{ color: '#ffd700' }} />
              ))}
            </div>

            {/* Content */}
            <p className="font-rajdhani text-white text-lg md:text-xl leading-relaxed mb-8 italic">
              &ldquo;{testimonials[current].content}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                style={{ background: 'rgba(212,175,55,0.1)', border: '2px solid rgba(212,175,55,0.3)' }}>
                {testimonials[current].avatar}
              </div>
              <div className="text-left">
                <p className="font-cinzel font-bold text-white">{testimonials[current].name}</p>
                <p className="font-rajdhani text-accent-mid text-sm">
                  {testimonials[current].role}, {testimonials[current].company}
                </p>
                <span className="tag-gold text-[10px] mt-1 inline-block">{testimonials[current].service}</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={prev}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-gold-dark/30 hover:border-gold-light/50 text-accent-mid hover:text-gold-light transition-all">
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === current ? '24px' : '8px',
                      height: '8px',
                      background: i === current ? '#ffd700' : 'rgba(212,175,55,0.3)',
                    }}
                  />
                ))}
              </div>
              <button onClick={next}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-gold-dark/30 hover:border-gold-light/50 text-accent-mid hover:text-gold-light transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Mini testimonials row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {testimonials.map((t, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              className={`glass rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                i === current ? 'border-gold-light/40' : 'border-gold-dark/10 hover:border-gold-dark/30'
              }`}
              style={{ border: `1px solid ${i === current ? 'rgba(255,215,0,0.4)' : 'rgba(212,175,55,0.1)'}` }}
            >
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={10} fill="#ffd700" style={{ color: '#ffd700' }} />
                ))}
              </div>
              <p className="font-cinzel text-white text-xs font-bold">{t.name}</p>
              <p className="font-rajdhani text-accent-dark text-[10px]">{t.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
