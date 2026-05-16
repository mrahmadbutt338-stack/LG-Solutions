import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Services — Web, App, AI & SAAS Development Pakistan',
  description: 'Explore Logitrix Solutions\' premium services: web development, app development, AI automation, social media management, SAAS development, and digital strategy.',
  keywords: ['web development services Pakistan', 'app development agency', 'AI automation Pakistan', 'SAAS development agency'],
  url: '/services',
});

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    slug: 'web-development',
    description: 'We build stunning, high-performance websites and web applications that convert visitors into customers. From landing pages to complex enterprise platforms.',
    features: [
      'Custom Website Design & Development',
      'E-Commerce Stores (Shopify, WooCommerce, Custom)',
      'Web Applications & SaaS Portals',
      'CMS Development (WordPress, Headless)',
      'API Design & Integration',
      'Performance Optimization & SEO',
      'Responsive & Mobile-First Design',
      '3-Month Post-Launch Support',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    price: '$299',
    timeline: '2-8 weeks',
    color: '#4a9eff',
    emoji: '🌐',
  },
  {
    icon: '📱',
    title: 'App Development',
    slug: 'app-development',
    description: 'Cross-platform mobile applications that deliver exceptional user experiences on both iOS and Android. Built with React Native and Flutter for maximum performance.',
    features: [
      'iOS App Development',
      'Android App Development',
      'Cross-Platform (React Native / Flutter)',
      'UI/UX Design & Prototyping',
      'App Store & Play Store Submission',
      'Push Notifications & Analytics',
      'Offline-First Architecture',
      'Ongoing Maintenance & Updates',
    ],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Expo'],
    price: '$999',
    timeline: '6-14 weeks',
    color: '#7c5cbf',
    emoji: '📱',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    slug: 'ai-automation',
    description: 'Leverage the power of artificial intelligence to automate your business workflows, build intelligent chatbots, and integrate cutting-edge AI capabilities.',
    features: [
      'Custom AI Chatbot Development',
      'LLM Integration (GPT-4, Claude, Gemini)',
      'RAG (Retrieval-Augmented Generation)',
      'Workflow & Process Automation',
      'AI Agent Development (LangChain)',
      'Data Pipeline & ETL Automation',
      'Natural Language Processing',
      'AI Model Fine-Tuning',
    ],
    tech: ['OpenAI', 'LangChain', 'Python', 'FastAPI', 'Pinecone', 'Hugging Face'],
    price: '$799',
    timeline: '3-10 weeks',
    color: '#00c896',
    emoji: '🤖',
  },
  {
    icon: '📣',
    title: 'Social Media Management',
    slug: 'social-media',
    description: 'Strategic social media management that builds your brand, grows your following, and drives real engagement that converts into business.',
    features: [
      'Social Media Strategy & Planning',
      'Professional Content Creation',
      'Graphic Design & Video Editing',
      'Community Management & Engagement',
      'Paid Advertising (Meta, Google Ads)',
      'Influencer Marketing',
      'Monthly Analytics Reports',
      'Brand Voice Development',
    ],
    tech: ['Instagram', 'Facebook', 'LinkedIn', 'X/Twitter', 'TikTok', 'YouTube'],
    price: '$199',
    timeline: 'Ongoing / Monthly',
    color: '#ff6b6b',
    emoji: '📣',
  },
  {
    icon: '☁️',
    title: 'SAAS Development',
    slug: 'saas-development',
    description: 'End-to-end SAAS platform development — from architecture to deployment. Multi-tenant, scalable, and built with enterprise-grade security.',
    features: [
      'Multi-Tenant Architecture',
      'Subscription & Billing (Stripe)',
      'Custom Admin Dashboard',
      'User Authentication & Roles',
      'API-First Design',
      'Cloud Deployment (AWS/Vercel)',
      'Scalable Infrastructure',
      'Analytics & Reporting',
    ],
    tech: ['Next.js', 'PostgreSQL', 'Redis', 'AWS', 'Stripe', 'Prisma'],
    price: '$2,999',
    timeline: '12-24 weeks',
    color: '#fdbe33',
    emoji: '☁️',
  },
  {
    icon: '📈',
    title: 'Digital Strategy & SEO',
    slug: 'digital-strategy',
    description: 'Data-driven digital strategies and technical SEO that put your business at the top of Google and drive qualified organic traffic.',
    features: [
      'Comprehensive SEO Audit',
      'Keyword Research & Strategy',
      'On-Page & Technical SEO',
      'Content Strategy & Creation',
      'Link Building',
      'Google Ads Management',
      'Conversion Rate Optimization',
      'Monthly Performance Reports',
    ],
    tech: ['SEMrush', 'Ahrefs', 'Google Analytics 4', 'Search Console', 'Screaming Frog'],
    price: '$299',
    timeline: 'Ongoing / 3 months minimum',
    color: '#ff9f43',
    emoji: '📈',
  },
];

export default function ServicesPage() {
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
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full"
            style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
            <span className="font-rajdhani text-xs tracking-[0.4em] text-gold-dark uppercase">What We Offer</span>
          </div>
          <h1 className="font-cinzel font-black text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Our <span className="gold-text">Services</span>
          </h1>
          <p className="font-rajdhani text-accent-mid text-xl max-w-2xl mx-auto">
            End-to-end digital solutions designed to transform your business and drive exceptional growth.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="space-y-10">
            {services.map((service, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-8 md:p-12 gold-glow-hover"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left */}
                  <div>
                    <div className="text-5xl mb-4">{service.emoji}</div>
                    <h2 className="font-cinzel font-bold text-white text-2xl mb-3">{service.title}</h2>
                    <p className="font-rajdhani text-accent-mid leading-relaxed mb-6">{service.description}</p>
                    <div className="space-y-2 mb-6">
                      <p className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase">Starting From</p>
                      <p className="font-cinzel font-black text-3xl" style={{ color: service.color }}>{service.price}</p>
                      <p className="font-rajdhani text-accent-dark text-xs">Timeline: {service.timeline}</p>
                    </div>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-gold inline-flex items-center gap-2 text-sm"
                    >
                      Get This Service <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Middle: Features */}
                  <div>
                    <h4 className="font-cinzel text-white text-sm tracking-widest mb-4">WHAT&apos;S INCLUDED</h4>
                    <ul className="space-y-3">
                      {service.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm font-rajdhani text-accent-mid">
                          <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: service.color }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Tech */}
                  <div>
                    <h4 className="font-cinzel text-white text-sm tracking-widest mb-4">TECHNOLOGIES</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg text-xs font-rajdhani font-600"
                          style={{
                            background: `${service.color}15`,
                            border: `1px solid ${service.color}33`,
                            color: service.color,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="font-rajdhani text-sm text-accent-mid hover:text-gold-light transition-colors underline underline-offset-4"
                    >
                      Learn more about {service.title} →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-cinzel font-bold text-white text-3xl mb-4">
            Not Sure Which Service? <span className="gold-text">Let&apos;s Talk.</span>
          </h2>
          <p className="font-rajdhani text-accent-mid text-lg mb-8 max-w-xl mx-auto">
            Book a free 30-minute consultation and we&apos;ll recommend the perfect solution for your business goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
              Free Consultation <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/923061610701" target="_blank" rel="noopener noreferrer"
              className="btn-outline-gold inline-flex items-center gap-2">
              💬 WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
