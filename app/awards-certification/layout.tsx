import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/awards-certification' },
  title: 'Awards & Certifications | Jeem Energy Solar',
  description: 'Explore Jeem Energy’s industry recognitions and global quality certifications in solar manufacturing. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Awards & Certifications | Jeem Energy Solar',
    description: 'Explore Jeem Energy’s industry recognitions and global quality certifications in solar manufacturing. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/awards-certification',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
