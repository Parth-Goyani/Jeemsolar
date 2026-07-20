import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/manufacturing' },
  title: 'Manufacturing | Jeem Energy Solar',
  description: 'Discover our state-of-the-art solar manufacturing facilities producing high-efficiency photovoltaic modules. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Manufacturing | Jeem Energy Solar',
    description: 'Discover our state-of-the-art solar manufacturing facilities producing high-efficiency photovoltaic modules. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/manufacturing',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
