import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #0d0d0c 0%, #1a1408 50%, #0d0d0c 100%)',
        }}
      />
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(212,175,55,0.15) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(184,134,11,0.1) 0%, transparent 50%)',
        }}
      />
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
            style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-rajdhani text-xs tracking-[0.3em] text-accent-mid uppercase">Available for New Projects</span>
          </div>

          <h2 className="font-cinzel font-black text-white mb-6"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1 }}>
            Ready to <span className="gold-text">Transform</span> Your Business?
          </h2>

          <p className="font-rajdhani text-accent-mid text-xl leading-relaxed mb-10">
            Join 30+ businesses that trusted Logitrix Solutions to build their digital future. Let&apos;s discuss your project — for free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/contact" className="btn-gold text-base px-10 py-5 flex items-center gap-2">
              Start Your Project <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/923061610701" target="_blank" rel="noopener noreferrer"
              className="btn-outline-gold text-base px-10 py-5 flex items-center gap-2">
              <span>💬</span> WhatsApp Us
            </a>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              { icon: '🛡️', text: '30-Day Guarantee' },
              { icon: '⚡', text: 'Fast Delivery' },
              { icon: '📞', text: '24/7 Support' },
              { icon: '🇵🇰', text: 'Based in Pakistan' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-accent-mid font-rajdhani text-sm">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
