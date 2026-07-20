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
  const results = {};

  for (const pagePath of PAGES) {
    const page = await browser.newPage();
    const pageIssues = {
      h1Count: 0,
      headingHierarchy: [],
      imagesWithoutAlt: [],
      poorLinkText: []
    };

    try {
      await page.goto(`${BASE_URL}${pagePath}`, { waitUntil: 'networkidle0', timeout: 30000 });
      
      const audit = await page.evaluate(() => {
        const issues = {
          h1Count: 0,
          headingHierarchy: [],
          imagesWithoutAlt: [],
          poorLinkText: []
        };

        // 1. Check h1 count
        const h1s = document.querySelectorAll('h1');
        issues.h1Count = h1s.length;

        // 2. Check heading hierarchy
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
        let prevLevel = 0;
        headings.forEach(h => {
          const level = parseInt(h.tagName[1]);
          if (prevLevel !== 0 && level > prevLevel + 1) {
            issues.headingHierarchy.push(`Skipped from H${prevLevel} to H${level}: "${h.textContent.trim().substring(0, 30)}"`);
          }
          prevLevel = level;
        });

        // 3. Check alt text on images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
          const alt = img.getAttribute('alt');
          const src = img.getAttribute('src') || 'unknown-src';
          if (!alt || alt.trim() === '' || alt.includes('.png') || alt.includes('.jpg') || alt.includes('.svg')) {
            issues.imagesWithoutAlt.push(`Missing or poor alt text for image: ${src}`);
          }
        });

        // 4. Check poor link text
        const links = document.querySelectorAll('a');
        const poorTexts = ['click here', 'learn more', 'read more', 'here', 'more'];
        links.forEach(link => {
          const text = link.textContent.trim().toLowerCase();
          if (poorTexts.includes(text)) {
            issues.poorLinkText.push(`Poor link text: "${link.textContent.trim()}" (href: ${link.getAttribute('href')})`);
          }
        });

        return issues;
      });

      results[pagePath] = audit;
    } catch (e) {
      console.error(`Error crawling ${pagePath}:`, e);
      results[pagePath] = { error: e.message };
    } finally {
      await page.close();
    }
  }

  await browser.close();
  
  fs.writeFileSync('audit_report.json', JSON.stringify(results, null, 2));
  console.log('Audit complete. Saved to audit_report.json');
}

run();
