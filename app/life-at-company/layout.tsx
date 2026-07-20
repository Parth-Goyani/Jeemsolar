import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/life-at-company' },
  title: 'Life at Jeem Energy Solar | Jeem Energy Solar',
  description: 'Experience the culture of innovation, inclusivity, and global impact at Jeem Energy. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Life at Jeem Energy Solar | Jeem Energy Solar',
    description: 'Experience the culture of innovation, inclusivity, and global impact at Jeem Energy. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/life-at-company',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
