import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const projects = [
  {
    id: 1,
    title: 'TechFlow SAAS Platform',
    category: 'SAAS',
    description: 'Multi-tenant project management platform with AI-powered task automation and real-time collaboration.',
    fullDescription: 'TechFlow is a comprehensive SAAS solution designed for modern engineering teams. It integrates project management with AI automation to streamline workflows and increase productivity. Built with a multi-tenant architecture, it supports thousands of teams with isolated data and custom configurations.',
    challenge: 'Engineering teams often struggle with fragmented tools and manual task management. TechFlow aimed to consolidate these into a single, AI-enhanced platform that could scale with growing teams.',
    solution: 'We built a high-performance web application using Next.js 14 and PostgreSQL. We integrated OpenAI for task automation and implemented a real-time collaboration engine using WebSockets. The platform includes a custom billing system with Stripe for subscription management.',
    results: [
      '300% faster task completion for early adopters',
      '80% reduction in manual data entry via AI automation',
      'Successful launch with 50+ enterprise teams',
      '99.9% uptime since launch',
    ],
    tags: ['Next.js', 'PostgreSQL', 'AI', 'Stripe', 'Tailwind CSS', 'TypeScript'],
    technologies: ['Next.js 14', 'PostgreSQL', 'Prisma', 'Stripe API', 'OpenAI', 'Zustand', 'Framer Motion'],
    gradient: 'from-blue-900/60 to-purple-900/60',
    emoji: '🚀',
    liveUrl: 'https://techflow.example.com',
    githubUrl: null,
    slug: 'techflow-saas',
  },
  {
    id: 2,
    title: 'MedAssist AI Chatbot',
    category: 'AI',
    description: 'Healthcare AI assistant powered by GPT-4 that handles patient queries, appointment booking, and medical triage.',
    fullDescription: 'MedAssist is an intelligent healthcare companion designed to bridge the gap between patients and medical providers. It leverages advanced NLP to understand patient symptoms, provide reliable medical information, and automate the appointment scheduling process.',
    challenge: 'Healthcare providers were overwhelmed by routine patient queries and manual scheduling, leading to long wait times and administrative burnout.',
    solution: 'We developed an AI-powered chatbot using LangChain and GPT-4. We implemented a RAG (Retrieval-Augmented Generation) system to ensure medical queries are answered based on verified medical documentation. The system integrates directly with clinic management software for real-time booking.',
    results: [
      '85% reduction in routine support tickets',
      '40% increase in appointment bookings',
      'Average response time under 3 seconds',
      'HIPAA compliant data handling',
    ],
    tags: ['OpenAI', 'LangChain', 'FastAPI', 'React', 'Pinecone', 'Python'],
    technologies: ['GPT-4', 'LangChain', 'FastAPI', 'Pinecone Vector DB', 'React', 'Tailwind CSS'],
    gradient: 'from-green-900/60 to-teal-900/60',
    emoji: '🤖',
    liveUrl: 'https://medassist.example.com',
    githubUrl: null,
    slug: 'medassist-ai',
  },
  {
    id: 3,
    title: 'EcomVibe Store',
    category: 'Web',
    description: 'High-performance e-commerce platform with dynamic pricing, inventory management, and Stripe checkout.',
    fullDescription: 'EcomVibe is a next-generation e-commerce platform built for speed and conversion. It features a headless architecture that allows for extreme performance and a seamless shopping experience across all devices.',
    challenge: 'Traditional e-commerce platforms were slow and lacked the flexibility needed for dynamic pricing and advanced inventory management.',
    solution: 'We built a headless e-commerce store using Next.js and the Shopify Storefront API. We implemented a custom backend for dynamic pricing logic and real-time inventory tracking. The frontend was optimized for Core Web Vitals to ensure maximum SEO performance.',
    results: [
      '2.4x conversion rate increase compared to previous site',
      'Sub-500ms page load times',
      '50% reduction in cart abandonment',
      'Seamless integration with global payment gateways',
    ],
    tags: ['Next.js', 'Shopify API', 'Stripe', 'TypeScript', 'Tailwind CSS', 'Redux'],
    technologies: ['Next.js', 'Shopify Storefront API', 'Stripe', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    gradient: 'from-orange-900/60 to-red-900/60',
    emoji: '🛒',
    liveUrl: 'https://ecomvibe.example.com',
    githubUrl: null,
    slug: 'ecomvibe',
  },
];

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  return generateSEO({
    title: `${project.title} | Case Study — Logitrix Solutions`,
    description: project.description,
    url: `/portfolio/${project.slug}`,
  });
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className={`relative py-32 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, white, transparent 70%)' }} />
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8 font-rajdhani text-sm">
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>
          <div className="max-w-3xl">
            <span className="tag-gold mb-6 inline-block bg-white/10 border-white/20 text-white">{project.category}</span>
            <h1 className="font-cinzel font-black text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              {project.title}
            </h1>
            <p className="font-rajdhani text-white/90 text-xl leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="font-cinzel font-bold text-white text-3xl mb-6">The <span className="gold-text">Challenge</span></h2>
                <p className="font-rajdhani text-accent-mid text-lg leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-cinzel font-bold text-white text-3xl mb-6">The <span className="gold-text">Solution</span></h2>
                <p className="font-rajdhani text-accent-mid text-lg leading-relaxed">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="font-cinzel font-bold text-white text-3xl mb-6">Key <span className="gold-text">Results</span></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.results.map((r, i) => (
                    <div key={i} className="glass rounded-xl p-6 flex items-start gap-4" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                      <CheckCircle2 size={24} className="text-green-400 mt-1 flex-shrink-0" />
                      <p className="font-rajdhani text-white text-sm leading-relaxed">{r}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="glass rounded-2xl p-8" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                <h3 className="font-cinzel font-bold text-white text-lg mb-6">Project Info</h3>
                <div className="space-y-6">
                  <div>
                    <p className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase mb-2">Technologies Used</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span key={t} className="tag-gold text-[10px]">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-rajdhani text-[10px] tracking-widest text-accent-dark uppercase mb-2">Links</p>
                    <div className="flex flex-col gap-3">
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-gold text-xs py-3 flex items-center justify-center gap-2">
                          Visit Live Site <ExternalLink size={12} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold text-xs py-3 flex items-center justify-center gap-2">
                          View Github <Github size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related */}
              <div className="glass rounded-2xl p-8" style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <h3 className="font-cinzel font-bold text-white text-lg mb-4">Share Project</h3>
                <div className="flex gap-4">
                  {['Twitter', 'LinkedIn', 'Facebook'].map((s) => (
                    <button key={s} className="w-10 h-10 rounded-full flex items-center justify-center border border-gold-dark/20 text-accent-mid hover:text-gold-light hover:border-gold-light transition-all">
                      <span className="text-xs">{s[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-cinzel font-bold text-white text-3xl mb-6">
            Like what you see? <span className="gold-text">Let&apos;s build yours.</span>
          </h2>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2 px-10 py-4">
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
