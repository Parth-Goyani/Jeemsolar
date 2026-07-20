import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/leadership' },
  title: 'Leadership | Jeem Energy Solar',
  description: 'Meet the executive team driving Jeem Energy’s innovation in solar technology and renewable energy solutions. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Leadership | Jeem Energy Solar',
    description: 'Meet the executive team driving Jeem Energy’s innovation in solar technology and renewable energy solutions. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/leadership',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
