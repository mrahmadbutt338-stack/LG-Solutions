import type { Metadata } from 'next';
import { Inter, Cinzel, Rajdhani } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import Cursor from '../components/ui/Cursor';
import FloatingContactGroup from '../components/ui/FloatingContactGroup';
import { organizationSchema, websiteSchema } from '../lib/seo';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cinzel',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-rajdhani',
});

export const metadata: Metadata = {
  title: {
    default: 'Logitrix Solutions — We Build. We Automate. We Scale.',
    template: '%s | Logitrix Solutions',
  },
  description:
    'Premium digital agency in Pakistan specializing in web development, app development, AI automation, SAAS development, and digital strategy.',
  keywords:
    'digital agency Pakistan, web development agency, app development Lahore, AI automation agency, SAAS development Pakistan, Logitrix Solutions',
  authors: [{ name: 'Logitrix Solutions', url: 'https://logitrixsolutions.com' }],
  creator: 'Logitrix Solutions',
  publisher: 'Logitrix Solutions',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://logitrixsolutions.com'),
  openGraph: {
    type: 'website',
    siteName: 'Logitrix Solutions',
    title: 'Logitrix Solutions — We Build. We Automate. We Scale.',
    description: 'Premium digital agency in Pakistan — Web, App, AI & SAAS Development.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@logitrixsolutions',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: 'your-google-site-verification-token',
  },
};

// Main layout for Logitrix Solutions
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${cinzel.variable} ${rajdhani.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema()),
          }}
        />
      </head>
      <body className="bg-background antialiased">
        <Cursor />
        {children}
        <FloatingContactGroup />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#232322',
              color: '#d4af37',
              border: '1px solid rgba(212,175,55,0.3)',
              fontFamily: 'Inter, sans-serif',
            },
            success: {
              iconTheme: { primary: '#ffd700', secondary: '#000' },
            },
          }}
        />
      </body>
    </html>
  );
}
