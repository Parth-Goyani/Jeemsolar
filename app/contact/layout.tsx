import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us | Jeem Energy Solar',
  description: 'Get in touch with Jeem Energy for inquiries about solar solutions, partnerships, or careers. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Contact Us | Jeem Energy Solar',
    description: 'Get in touch with Jeem Energy for inquiries about solar solutions, partnerships, or careers. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/contact',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
