import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/solutions/green-hydrogen' },
  title: 'Green Hydrogen | Jeem Energy Solar',
  description: 'Pioneering green hydrogen production powered by our next-generation solar technologies. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Green Hydrogen | Jeem Energy Solar',
    description: 'Pioneering green hydrogen production powered by our next-generation solar technologies. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/solutions/green-hydrogen',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
