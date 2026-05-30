import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Pricing from '../../../components/sections/Pricing';
import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Pricing — Transparent Plans for Every Business',
  description: 'Logitrix Solutions pricing plans: Starter $299/mo, Professional $799/mo, Enterprise custom. No hidden fees. 30-day money-back guarantee.',
  keywords: ['web development pricing Pakistan', 'agency pricing plans', 'digital agency cost Pakistan'],
  url: '/pricing',
});

const addons = [
  { name: 'Extra Revision Rounds', price: '$49/round' },
  { name: 'Dedicated Project Manager', price: '$199/mo' },
  { name: 'Advanced SEO Package', price: '$149/mo' },
  { name: 'Custom Email Templates', price: '$99' },
  { name: 'App Store Optimization (ASO)', price: '$149' },
  { name: 'Social Media Ad Management', price: '$299/mo' },
  { name: 'Monthly Analytics Report', price: '$79/mo' },
  { name: 'White-Label Reporting', price: '$199/mo' },
];

const faqs = [
  { q: 'Are there any setup fees?', a: 'No hidden setup fees. The price you see is the price you pay. We believe in radical transparency.' },
  { q: 'Can I upgrade or downgrade my plan?', a: 'Absolutely! You can change plans at any time. We\'ll prorate the difference for upgrades and apply credit for downgrades.' },
  { q: 'What\'s included in the free consultation?', a: 'A 30-minute call where we discuss your business goals, technical requirements, and recommend the best approach. No sales pressure.' },
  { q: 'Do you offer refunds?', a: 'Yes! We offer a 30-day money-back guarantee if you\'re not satisfied with our work. Your investment is protected.' },
  { q: 'What payment methods do you accept?', a: 'Bank transfer, Easypaisa, JazzCash, PayPal, and international wire transfers. We also offer installment plans for larger projects.' },
];

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0d0d0c 0%, #1a1408 50%, #0d0d0c 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-inter font-black text-white mb-4 tracking-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            Simple <span className="gold-text">Pricing</span>
          </h1>
          <p className="font-inter text-accent-mid text-lg max-w-2xl mx-auto opacity-70">
            Transparent, flexible pricing with no hidden fees. Scale up or down as your business grows.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <Pricing />

      {/* Add-ons */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight uppercase tracking-wider">Add-On <span className="gold-text">Services</span></h2>
            <p className="font-inter text-accent-mid opacity-70 text-sm">Enhance any plan with these optional extras.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addons.map((addon, i) => (
              <div key={i} className="glass rounded-xl p-5 flex items-start justify-between gap-4"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="flex items-start gap-2">
                  <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#d4af37' }} />
                  <span className="font-inter text-accent-mid text-[13px] font-medium opacity-80">{addon.name}</span>
                </div>
                <span className="font-inter font-black text-gold-dark text-[10px] tracking-widest uppercase whitespace-nowrap">{addon.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight uppercase tracking-wider">Pricing <span className="gold-text">FAQs</span></h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass rounded-xl p-6" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <h4 className="font-inter font-bold text-white mb-2 text-sm tracking-tight uppercase tracking-wide opacity-90">{faq.q}</h4>
                <p className="font-inter text-accent-mid text-xs leading-relaxed opacity-60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Quote */}
      <section className="py-24" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight uppercase tracking-wider">
            Need a <span className="gold-text">Custom Quote?</span>
          </h2>
          <p className="font-inter text-accent-mid text-lg mb-10 max-w-xl mx-auto opacity-70">
            Every business is unique. Tell us what you need and we&apos;ll craft a custom proposal within 24 hours.
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-12 py-4">
            Get Custom Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
