const puppeteer = require('puppeteer');
const fs = require('fs');

const PAGES = [
  '/',
  '/about',
  '/leadership',
  '/awards-certification',
  '/manufacturing',
  '/solutions/epc',
  '/solutions/energy-storage',
  '/solutions/green-hydrogen',
  '/life-at-company',
  '/career',
  '/network',
  '/contact'
];

const BASE_URL = 'http://localhost:3000';

async function run() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const results = [];

  for (const pagePath of PAGES) {
    const page = await browser.newPage();
    try {
      await page.goto(`${BASE_URL}${pagePath}`, { waitUntil: 'networkidle0', timeout: 30000 });
      
      const seoData = await page.evaluate(() => {
        const getMeta = (name) => {
          const el = document.querySelector(`meta[name="${name}"]`) || document.querySelector(`meta[property="${name}"]`);
          return el ? el.getAttribute('content') : null;
        };
        const getCanonical = () => {
          const el = document.querySelector('link[rel="canonical"]');
          return el ? el.getAttribute('href') : null;
        };

        return {
          title: document.title,
          description: getMeta('description'),
          canonical: getCanonical(),
          ogTitle: getMeta('og:title'),
          ogDescription: getMeta('og:description'),
          ogImage: getMeta('og:image'),
          ogUrl: getMeta('og:url')
        };
      });

      results.push({
        page: pagePath,
        data: seoData
      });
    } catch (e) {
      console.error(`Error crawling ${pagePath}:`, e);
      results.push({ page: pagePath, error: e.message });
    } finally {
      await page.close();
    }
  }

  await browser.close();
  
  fs.writeFileSync('seo_report.json', JSON.stringify(results, null, 2));
  console.log('SEO crawl complete. Saved to seo_report.json');
}

run();
