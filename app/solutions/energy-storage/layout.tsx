import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/solutions/energy-storage' },
  title: 'Energy Storage | Jeem Energy Solar',
  description: 'Advanced Battery Energy Storage Systems (BESS) for reliable, round-the-clock solar power management. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Energy Storage | Jeem Energy Solar',
    description: 'Advanced Battery Energy Storage Systems (BESS) for reliable, round-the-clock solar power management. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/solutions/energy-storage',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
