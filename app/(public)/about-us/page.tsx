import type { Metadata } from 'next';
import { generateSEO } from '../../../lib/seo';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'About Logitrix Solutions — Pakistan\'s Premium Digital Agency',
  description: 'Learn about Logitrix Solutions — our story, mission, values, and the expert team behind Pakistan\'s most trusted digital agency.',
  keywords: ['about digital agency Pakistan', 'web agency team Lahore', 'best agency Pakistan'],
  url: '/about-us',
});

const values = [
  { icon: '💡', title: 'Innovation', desc: 'We embrace cutting-edge technologies and creative solutions to stay ahead of industry trends.' },
  { icon: '🏆', title: 'Excellence', desc: 'Every project is executed with meticulous attention to detail and relentless pursuit of quality.' },
  { icon: '🤝', title: 'Integrity', desc: 'Transparent communication, honest pricing, and ethical business practices in everything we do.' },
  { icon: '🎯', title: 'Results-Driven', desc: 'We measure success by the real business outcomes we deliver for our clients.' },
  { icon: '👥', title: 'Collaboration', desc: 'Your team becomes our team. We work as true partners invested in your success.' },
  { icon: '⚡', title: 'Client-First', desc: 'Your vision, goals, and satisfaction are always at the center of every decision we make.' },
];

const timeline = [
  { year: '2021', title: 'Founded', desc: 'Logitrix Solutions was founded by Madha Arif with a vision to bring world-class digital solutions to Pakistan.' },
  { year: '2022', title: 'First 10 Clients', desc: 'Delivered 15+ projects, earning trust across web development and digital strategy.' },
  { year: '2023', title: 'AI Integration', desc: 'Launched AI automation services, helping clients automate workflows with cutting-edge LLMs.' },
  { year: '2024', title: 'SAAS Specialization', desc: 'Became Pakistan\'s leading SAAS development agency with 5 flagship platforms.' },
  { year: '2025', title: 'Scale & Growth', desc: '50+ projects, 30+ clients, expanded services, and a growing team of expert engineers.' },
];

const techCategories = [
  { name: 'Frontend', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'] },
  { name: 'Backend', techs: ['Node.js', 'Python', 'FastAPI', 'GraphQL', 'REST APIs', 'WebSockets'] },
  { name: 'Mobile', techs: ['React Native', 'Flutter', 'Expo', 'Swift', 'Kotlin'] },
  { name: 'AI & ML', techs: ['OpenAI GPT-4', 'LangChain', 'Pinecone', 'Hugging Face', 'TensorFlow'] },
  { name: 'Database', techs: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Supabase'] },
  { name: 'Cloud', techs: ['AWS', 'Vercel', 'Docker', 'Nginx', 'CI/CD'] },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Hero */}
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
            <span className="font-inter text-[10px] tracking-[0.4em] text-gold-dark uppercase font-bold">Who We Are</span>
          </div>
          <h1 className="font-inter font-black text-white mb-4 tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
            About <span className="gold-text">Logitrix</span>
          </h1>
          <p className="font-inter text-accent-mid text-lg max-w-2xl mx-auto opacity-70">
            Pakistan&apos;s premier SAAS-based digital agency — transforming ideas into powerful digital experiences since 2021.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-inter font-black text-white text-3xl mb-6 tracking-tight">Our <span className="gold-text">Story</span></h2>
              <p className="font-inter text-accent-mid leading-relaxed text-base mb-5 opacity-80">
                Logitrix Solutions was founded with a simple but powerful belief: that Pakistan deserves world-class digital services at accessible prices. We started as a small web development studio and grew into a full-service SAAS agency.
              </p>
              <p className="font-inter text-accent-mid leading-relaxed mb-5 text-base opacity-80">
                Today, we&apos;re a team of passionate engineers, designers, and strategists who combine technical expertise with creative excellence. Our focus is simple — deliver measurable results that transform businesses.
              </p>
              <p className="font-inter text-accent-mid leading-relaxed mb-8 text-base opacity-80">
                From AI automation to enterprise SAAS platforms, from social media growth to complete digital transformation — we&apos;ve helped 30+ businesses across Pakistan and beyond achieve their digital goals.
              </p>
              <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-10 py-4">
                Work With Us <ArrowRight size={16} />
              </Link>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-inter font-black text-[10px] flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, #b8860b, #ffd700)',
                        color: '#000',
                        boxShadow: '0 0 20px rgba(212,175,55,0.3)',
                      }}>
                      {item.year.slice(2)}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 mt-2" style={{ background: 'linear-gradient(to bottom, rgba(212,175,55,0.4), rgba(212,175,55,0.05))' }} />
                    )}
                  </div>
                  <div className="pb-6">
                    <p className="font-inter text-gold-dark text-[10px] font-bold uppercase tracking-widest mb-1">{item.year}</p>
                    <h4 className="font-inter font-bold text-white mb-1 tracking-tight">{item.title}</h4>
                    <p className="font-inter text-accent-mid text-xs opacity-70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-10"
              style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-inter font-black text-white text-xl mb-4 tracking-tight uppercase tracking-widest">Our Mission</h3>
              <p className="font-inter text-accent-mid leading-relaxed text-sm opacity-70">
                To empower businesses across Pakistan and beyond with cutting-edge digital solutions — making enterprise-grade technology accessible, affordable, and impactful for every business, regardless of size.
              </p>
            </div>
            <div className="glass rounded-2xl p-10"
              style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
              <div className="text-4xl mb-4">🔮</div>
              <h3 className="font-inter font-black text-white text-xl mb-4 tracking-tight uppercase tracking-widest">Our Vision</h3>
              <p className="font-inter text-accent-mid leading-relaxed text-sm opacity-70">
                To become South Asia&apos;s most trusted digital agency — recognized globally for AI-powered SAAS solutions, exceptional client outcomes, and for positioning Pakistan as a leading hub of premium digital innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding" style={{ background: '#0d0d0c' }}>
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
            <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-gold-dark font-bold">Leadership</span>
            <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, #d4af37, transparent)' }} />
          </div>
          <h2 className="font-inter font-black text-white text-3xl mb-12 tracking-tight">Meet Our <span className="gold-text">Founder & CEO</span></h2>
          
          <div className="max-w-md mx-auto">
            <div className="glass rounded-3xl p-8 relative group" style={{ border: '1px solid rgba(212,175,55,0.3)' }}>
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gold-light" />
              <div className="w-32 h-32 rounded-full mx-auto mb-6 border-2 border-gold-dark/30 p-1">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gold-dark to-gold-light flex items-center justify-center text-3xl font-black text-black">
                  MA
                </div>
              </div>
              <h3 className="font-inter font-black text-white text-2xl mb-1">Madha Arif</h3>
              <p className="font-inter text-gold-light text-xs font-bold uppercase tracking-[0.2em] mb-4">Founder & CEO</p>
              <p className="font-inter text-accent-mid text-sm leading-relaxed opacity-70">
                A visionary entrepreneur and technical leader dedicated to transforming Pakistan's digital landscape through innovation and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">Our Core <span className="gold-text">Values</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="glass rounded-xl p-6 gold-glow-hover"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h4 className="font-inter font-bold text-white mb-2 tracking-tight uppercase tracking-wider text-sm">{v.title}</h4>
                <p className="font-inter text-accent-mid text-xs leading-relaxed opacity-70">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-padding" style={{ background: '#1a1a18' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">Our <span className="gold-text">Tech Stack</span></h2>
            <p className="font-inter text-accent-mid text-base opacity-70">We master the tools that power the modern web.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((cat, i) => (
              <div key={i} className="glass rounded-xl p-6"
                style={{ border: '1px solid rgba(212,175,55,0.1)' }}>
                <h4 className="font-inter font-bold text-white mb-4 text-[10px] tracking-[0.3em] uppercase opacity-40">{cat.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {cat.techs.map((tech) => (
                    <span key={tech} className="tag-gold text-[10px] font-bold uppercase tracking-wider">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: '#232322' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-inter font-black text-white text-3xl mb-4 tracking-tight">Ready to <span className="gold-text">Work Together?</span></h2>
          <p className="font-inter text-accent-mid text-lg mb-10 opacity-70">Let&apos;s build something extraordinary for your business.</p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase px-12 py-4">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
