import SectionHeader from '@/components/ui/SectionHeader';

const steps = [
  { num: '01', title: 'Discovery', desc: 'We analyze your business, goals, target audience, and competitive landscape to build a solid foundation.', icon: '🔍' },
  { num: '02', title: 'Strategy', desc: 'A comprehensive roadmap is crafted covering tech stack, features, timelines, and success metrics.', icon: '🎯' },
  { num: '03', title: 'Design', desc: 'Premium UI/UX designs that wow users — wireframes, prototypes, and pixel-perfect mockups.', icon: '🎨' },
  { num: '04', title: 'Develop', desc: 'Expert engineers build your solution with clean, scalable, production-ready code.', icon: '⚙️' },
  { num: '05', title: 'Test', desc: 'Rigorous QA, performance testing, security audits, and user acceptance testing.', icon: '✅' },
  { num: '06', title: 'Launch', desc: 'Seamless deployment with zero downtime, monitoring setup, and go-live support.', icon: '🚀' },
  { num: '07', title: 'Support', desc: 'Ongoing maintenance, feature updates, performance optimization, and dedicated support.', icon: '🛡️' },
];

export default function Process() {
  return (
    <section className="section-padding relative" style={{ background: '#232322' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%)' }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Our Process"
          title="How We"
          titleAccent="Work"
          subtitle="A battle-tested process that ensures predictable results, transparent communication, and exceptional outcomes."
        />

        {/* Process steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[calc(100%/14)] right-[calc(100%/14)] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #b8860b 10%, #ffd700 50%, #b8860b 90%, transparent)' }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                {/* Number bubble */}
                <div
                  className="relative w-24 h-24 rounded-full flex flex-col items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: 'rgba(212,175,55,0.08)',
                    border: '1px solid rgba(212,175,55,0.2)',
                    boxShadow: '0 0 0 0 rgba(212,175,55,0)',
                  }}
                >
                  <span className="text-2xl mb-0.5">{step.icon}</span>
                  <span className="font-inter font-black text-[10px]" style={{ color: '#ffd700' }}>{step.num}</span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.15), transparent)' }}
                  />
                </div>

                <h4 className="font-inter font-bold text-white text-sm mb-2 tracking-tight uppercase tracking-wider">{step.title}</h4>
                <p className="font-inter text-accent-dark text-[11px] leading-relaxed opacity-70">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
