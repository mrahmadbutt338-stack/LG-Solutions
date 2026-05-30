import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import AboutSection from '@/components/sections/About';
import Portfolio from '@/components/sections/Portfolio';
import Pricing from '@/components/sections/Pricing';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Process from '@/components/sections/Process';
import type { Metadata } from 'next';
import { generateSEO, organizationSchema, websiteSchema } from '@/lib/seo';
import JsonLd from '@/components/ui/JsonLd';

export const metadata: Metadata = generateSEO({ 
  title: 'Logitrix Solutions — We Build. We Automate. We Scale.',
  description:
    'Pakistan\'s premium digital agency for web development, app development, AI automation & SAAS. 50+ projects delivered. Get started today.',
  keywords: ['digital agency', 'web development Pakistan', 'AI automation', 'SAAS development'],
  url: '/',
});

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <Hero />
      <Services />
      <AboutSection />
      <Process />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <CTA />
    </main>
  );
}
