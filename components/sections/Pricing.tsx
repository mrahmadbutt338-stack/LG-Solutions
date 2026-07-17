'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Star } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 299,
    icon: '🚀',
    description: 'Perfect for startups and small businesses launching online.',
    features: [
      'Custom Landing Page',
      'Basic SEO Optimization',
      'Social Media (2 platforms)',
      'Monthly Performance Report',
      'Email Support',
      'SSL & Hosting Setup',
      '3 Revision Rounds',
    ],
    notIncluded: ['Mobile App', 'AI Integration', 'Priority Support'],
    color: '#8e8e8e',
    popular: false,
  },
  {
    name: 'Professional',
    monthlyPrice: 799,
    icon: '⚡',
    description: 'The complete digital growth package for scaling businesses.',
    features: [
      'Full Web Application',
      'Mobile App (iOS + Android)',
      'AI Chatbot Integration',
      'Social Media (5 platforms)',
      'Analytics Dashboard',
      'Priority Support (24-48h)',
      'Unlimited Revisions',
      'SEO + Content Strategy',
      'Monthly Strategy Call',
    ],
    notIncluded: [],
    color: '#ffd700',
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: null,
    icon: '👑',
    description: 'Fully custom solutions for large-scale enterprise operations.',
    features: [
      'Custom SAAS Platform',
      'Full AI Suite',
      'Dedicated Development Team',
      '24/7 Priority Support',
      'White-Label Solutions',
      'Custom Integrations',
      'Dedicated Account Manager',
      'SLA Guarantee',
      'Quarterly Business Reviews',
    ],
    notIncluded: [],
    color: '#cd7f32',
    popular: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section-padding relative" style={{ background: '#1a1a18' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 60%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Pricing"
          title="Transparent"
          titleAccent="Pricing"
          subtitle="Choose the plan that fits your ambition. No hidden fees. Scale as you grow."
        />

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-14">
          <span className={`font-inter text-[11px] font-bold uppercase tracking-wider ${!yearly ? 'text-white' : 'text-accent-dark'}`}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            className="relative w-14 h-7 rounded-full transition-all duration-300"
            style={{ background: yearly ? 'linear-gradient(135deg, #b8860b, #ffd700)' : 'rgba(212,175,55,0.2)' }}
          >
            <span
              className="absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all duration-300"
              style={{ left: yearly ? '30px' : '4px' }}
            />
          </button>
          <span className={`font-inter text-[11px] font-bold uppercase tracking-wider ${yearly ? 'text-white' : 'text-accent-dark'}`}>
            Yearly <span className="text-green-400 text-[10px]">(Save 20%)</span>
          </span>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`glass rounded-2xl p-8 relative transition-all duration-500 ${plan.popular ? 'scale-105 z-10' : 'hover:scale-102'}`}
              style={{
                border: `1px solid ${plan.popular ? 'rgba(255,215,0,0.4)' : 'rgba(212,175,55,0.1)'}`,
                boxShadow: plan.popular ? '0 0 40px rgba(255,215,0,0.15)' : undefined,
              }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 px-4 py-1.5 rounded-full text-[9px] font-inter tracking-[0.2em] font-bold text-black uppercase"
                    style={{ background: 'linear-gradient(135deg, #b8860b, #ffd700)' }}>
                    <Star size={10} fill="black" /> Most Popular
                  </div>
                </div>
              )}

              {/* Header */}
              <div className="text-3xl mb-4">{plan.icon}</div>
              <h3 className="font-inter font-bold text-white text-xl mb-2 tracking-tight">{plan.name}</h3>
              <p className="font-inter text-accent-mid text-sm mb-6 opacity-70 leading-relaxed">{plan.description}</p>

              {/* Price */}
              <div className="mb-8">
                {plan.monthlyPrice ? (
                  <div className="flex items-baseline gap-2">
                    <span className="font-inter font-black text-4xl tracking-tighter" style={{ color: plan.color }}>
                      ${yearly ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice}
                    </span>
                    <span className="font-inter text-accent-dark text-xs uppercase font-bold tracking-widest opacity-60">/month</span>
                  </div>
                ) : (
                  <span className="font-inter font-black text-4xl tracking-tighter" style={{ color: plan.color }}>Custom</span>
                )}
                {yearly && plan.monthlyPrice && (
                  <p className="text-green-400 text-[10px] font-inter font-bold uppercase tracking-wider mt-2">
                    Save ${Math.round(plan.monthlyPrice * 0.2 * 12)}/year
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-xs font-inter text-accent-mid">
                    <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                    <span className="opacity-80">{f}</span>
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-xs font-inter text-accent-dark opacity-30 line-through decoration-1">
                    <Check size={14} className="mt-0.5 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?plan=${plan.name}`}
                className={plan.popular ? 'btn-gold w-full justify-center text-[10px] py-4 font-bold tracking-[0.2em]' : 'btn-outline-gold w-full justify-center text-[10px] py-4 font-bold tracking-[0.2em] border-white/10 text-white'}
              >
                CHOOSE {plan.name.toUpperCase()}
              </Link>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className="text-center mt-14">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
            style={{ background: 'rgba(212,175,55,0.05)', border: '1px solid rgba(212,175,55,0.2)' }}>
            <span className="text-xl">🛡️</span>
            <span className="font-rajdhani text-sm text-accent-mid">
              <span style={{ color: '#ffd700' }} className="font-bold">30-day money-back guarantee</span> — No questions asked
            </span>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/pricing" className="font-rajdhani text-sm text-accent-dark hover:text-gold-light transition-colors underline underline-offset-4">
            View full pricing details & add-ons →
          </Link>
        </div>
      </div>
    </section>
  );
}
