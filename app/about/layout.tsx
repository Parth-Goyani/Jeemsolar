import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us | Jeem Energy Solar',
  description: 'Learn about Jeem Energy’s mission to power a sustainable future with cutting-edge solar module manufacturing and global distribution networks.',
  openGraph: {
    title: 'About Us | Jeem Energy Solar',
    description: 'Learn about Jeem Energy’s mission to power a sustainable future with cutting-edge solar module manufacturing and global distribution networks.',
    url: 'https://jeemenergy.com/about',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
