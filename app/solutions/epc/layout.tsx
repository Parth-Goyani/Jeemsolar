import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/solutions/epc' },
  title: 'EPC Solutions | Jeem Energy Solar',
  description: 'Turnkey Engineering, Procurement, and Construction solar solutions for utility and commercial scale projects. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'EPC Solutions | Jeem Energy Solar',
    description: 'Turnkey Engineering, Procurement, and Construction solar solutions for utility and commercial scale projects. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/solutions/epc',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
