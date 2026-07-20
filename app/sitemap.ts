import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/leadership', '/awards-certification', '/manufacturing', '/solutions/epc', '/solutions/energy-storage', '/solutions/green-hydrogen', '/life-at-company', '/career', '/network', '/contact'];
  
  return routes.map((route) => ({
    url: `https://jeemenergy.com${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
