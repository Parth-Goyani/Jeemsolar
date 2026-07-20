const fs = require('fs');
const path = require('path');

const PAGES = [
  { dir: 'app/about', title: 'About Us | Jeem Energy', desc: 'Learn about Jeem Energy’s mission to power a sustainable future with cutting-edge solar module manufacturing and global distribution networks.' },
  { dir: 'app/leadership', title: 'Leadership | Jeem Energy', desc: 'Meet the executive team driving Jeem Energy’s innovation in solar technology and renewable energy solutions.' },
  { dir: 'app/awards-certification', title: 'Awards & Certifications | Jeem Energy', desc: 'Explore Jeem Energy’s industry recognitions and global quality certifications in solar manufacturing.' },
  { dir: 'app/manufacturing', title: 'Manufacturing | Jeem Energy', desc: 'Discover our state-of-the-art solar manufacturing facilities producing high-efficiency photovoltaic modules.' },
  { dir: 'app/solutions/epc', title: 'EPC Solutions | Jeem Energy', desc: 'Turnkey Engineering, Procurement, and Construction solar solutions for utility and commercial scale projects.' },
  { dir: 'app/solutions/energy-storage', title: 'Energy Storage | Jeem Energy', desc: 'Advanced Battery Energy Storage Systems (BESS) for reliable, round-the-clock solar power management.' },
  { dir: 'app/solutions/green-hydrogen', title: 'Green Hydrogen | Jeem Energy', desc: 'Pioneering green hydrogen production powered by our next-generation solar technologies.' },
  { dir: 'app/life-at-company', title: 'Life at Jeem Energy Solar | Jeem Energy', desc: 'Experience the culture of innovation, inclusivity, and global impact at Jeem Energy.' },
  { dir: 'app/career', title: 'Careers | Jeem Energy', desc: 'Join Jeem Energy and build a rewarding career powering the global transition to renewable energy.' },
  { dir: 'app/network', title: 'Our Network | Jeem Energy', desc: 'Connect with our global network of authorized solar distributors and EPC partners.' },
  { dir: 'app/contact', title: 'Contact Us | Jeem Energy', desc: 'Get in touch with Jeem Energy for inquiries about solar solutions, partnerships, or careers.' }
];

PAGES.forEach(page => {
  const fullPath = path.join('c:/Users/hp/Desktop/demo_final', page.dir, 'layout.tsx');
  const route = page.dir.replace('app/', '/');
  
  const content = `import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '${page.title}',
  description: '${page.desc}',
  openGraph: {
    title: '${page.title}',
    description: '${page.desc}',
    url: 'https://jeemenergy.com${route}',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
`;

  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Created layout for ${route}`);
});
