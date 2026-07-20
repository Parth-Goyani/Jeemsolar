import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/network' },
  title: 'Our Network | Jeem Energy Solar',
  description: 'Connect with our global network of authorized solar distributors and EPC partners. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
  openGraph: {
    title: 'Our Network | Jeem Energy Solar',
    description: 'Connect with our global network of authorized solar distributors and EPC partners. Discover how our TOPCon technology and advanced engineering deliver unmatched efficiency and ROI.',
    url: 'https://jeemenergy.com/network',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
