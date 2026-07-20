const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const routes = [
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

async function runAudit() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const report = [];

  const seenTitles = new Set();
  const seenDescriptions = new Set();
  
  let sitemapExists = fs.existsSync(path.join(__dirname, 'app', 'sitemap.xml')) || 
                      fs.existsSync(path.join(__dirname, 'app', 'sitemap.ts')) ||
                      fs.existsSync(path.join(__dirname, 'public', 'sitemap.xml'));
                      
  let robotsExists = fs.existsSync(path.join(__dirname, 'app', 'robots.txt')) || 
                     fs.existsSync(path.join(__dirname, 'app', 'robots.ts')) ||
                     fs.existsSync(path.join(__dirname, 'public', 'robots.txt'));

  report.push(`### Global Files`);
  report.push(`- **sitemap.xml**: ${sitemapExists ? 'Found' : 'MISSING'}`);
  report.push(`- **robots.txt**: ${robotsExists ? 'Found' : 'MISSING'}`);
  report.push('');

  for (const route of routes) {
    report.push(`### Route: ${route}`);
    const page = await browser.newPage();
    
    try {
      await page.goto(`http://localhost:3008${route}`, { waitUntil: 'networkidle0' });
      
      const seoData = await page.evaluate(() => {
        const title = document.title;
        const metaDesc = document.querySelector('meta[name="description"]')?.content || '';
        const canonical = document.querySelector('link[rel="canonical"]')?.href || '';
        const ogTitle = document.querySelector('meta[property="og:title"]')?.content || '';
        const ogDesc = document.querySelector('meta[property="og:description"]')?.content || '';
        
        const h1s = document.querySelectorAll('h1').length;
        const allHeadings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => h.tagName);
        const images = Array.from(document.querySelectorAll('img')).map(img => ({
          src: img.src,
          alt: img.getAttribute('alt')
        }));

        return { title, metaDesc, canonical, ogTitle, ogDesc, h1s, allHeadings, images };
      });

      // 1. Title
      if (!seoData.title) {
        report.push(`- ❌ **Title**: Missing`);
      } else {
        const len = seoData.title.length;
        let status = len >= 50 && len <= 60 ? '✅' : '⚠️';
        if (seenTitles.has(seoData.title)) status = '❌ DUPLICATE';
        seenTitles.add(seoData.title);
        report.push(`- ${status} **Title**: "${seoData.title}" (${len} chars)`);
      }

      // 2. Meta Description
      if (!seoData.metaDesc) {
        report.push(`- ❌ **Meta Description**: Missing`);
      } else {
        const len = seoData.metaDesc.length;
        let status = len >= 140 && len <= 160 ? '✅' : '⚠️';
        if (seenDescriptions.has(seoData.metaDesc)) status = '❌ DUPLICATE';
        seenDescriptions.add(seoData.metaDesc);
        report.push(`- ${status} **Meta Description**: "${seoData.metaDesc.substring(0,30)}..." (${len} chars)`);
      }

      // 3. Canonical & OG
      report.push(`- ${seoData.canonical ? '✅' : '❌'} **Canonical**: ${seoData.canonical || 'Missing'}`);
      report.push(`- ${seoData.ogTitle && seoData.ogDesc ? '✅' : '❌'} **Open Graph Tags**: ${seoData.ogTitle ? 'Found' : 'Missing'}`);

      // 4. Headings
      report.push(`- ${seoData.h1s === 1 ? '✅' : '❌'} **H1 Count**: ${seoData.h1s}`);
      
      // Basic hierarchy check (e.g., H3 before H2?)
      let hierarchyValid = true;
      let lastH = 1;
      for (const h of seoData.allHeadings) {
        const level = parseInt(h.replace('H', ''));
        if (level > lastH + 1) {
          hierarchyValid = false;
        }
        lastH = level;
      }
      report.push(`- ${hierarchyValid ? '✅' : '⚠️'} **Heading Hierarchy**: ${seoData.allHeadings.join(' > ')}`);

      // 5. Images
      const missingAlt = seoData.images.filter(img => img.alt === null || img.alt.trim() === '');
      report.push(`- ${missingAlt.length === 0 ? '✅' : '❌'} **Images**: ${missingAlt.length} missing alt text out of ${seoData.images.length}`);

    } catch (e) {
      report.push(`- ❌ **Error**: Failed to load page. Server running?`);
    }

    report.push('');
    await page.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'seo_report.md'), report.join('\n'));
  console.log("SEO Audit complete!");
}

runAudit().catch(console.error);
