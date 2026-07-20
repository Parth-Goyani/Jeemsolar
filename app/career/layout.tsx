import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/career' },
  title: 'Careers | Jeem Energy Solar',
  description: 'Join Jeem Energy and build a rewarding career powering the global transition to renewable energy. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Careers | Jeem Energy Solar',
    description: 'Join Jeem Energy and build a rewarding career powering the global transition to renewable energy. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/career',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
