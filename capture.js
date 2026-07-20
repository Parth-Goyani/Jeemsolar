const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const outDir = 'C:/Users/hp/.gemini/antigravity-ide/brain/8df5e61f-5920-4a10-bf55-a45811548bea/screenshots';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const routes = [
  '/', '/about', '/leadership', '/awards-certification', '/manufacturing',
  '/solutions/epc', '/solutions/energy-storage', '/solutions/green-hydrogen',
  '/life-at-company', '/career', '/network', '/contact'
];
const baseUrl = 'http://localhost:3010';

async function capture() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Wait a moment for server to truly wake up
  await new Promise(r => setTimeout(r, 2000));

  let md = '# Visual Audit Screenshots\n\n';

  for (const route of routes) {
    const safeName = route === '/' ? 'home' : route.replace(/\//g, '_').substring(1);
    console.log(`Testing ${route}...`);
    md += `## ${route}\n\n`;

    // 1. Timing Checks (1440px)
    await page.setViewport({ width: 1440, height: 900 });
    
    try {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'load', timeout: 10000 });
    } catch (e) {
      console.log(`Failed to load ${route}:`, e.message);
      continue;
    }

    let p0 = path.join(outDir, `${safeName}_0s.webp`);
    await page.screenshot({ path: p0, type: 'webp' });
    
    await new Promise(r => setTimeout(r, 1000));
    let p1 = path.join(outDir, `${safeName}_1s.webp`);
    await page.screenshot({ path: p1, type: 'webp' });

    await new Promise(r => setTimeout(r, 1000));
    let p2 = path.join(outDir, `${safeName}_2s.webp`);
    await page.screenshot({ path: p2, type: 'webp' });

    md += `### Loading Sequence (0s, 1s, 2s)\n`;
    md += `![0s](file:///${p0.replace(/\\/g, '/')}) `;
    md += `![1s](file:///${p1.replace(/\\/g, '/')}) `;
    md += `![2s](file:///${p2.replace(/\\/g, '/')})\n\n`;

    md += `### Full Page Viewports\n`;
    let p1440 = path.join(outDir, `${safeName}_1440.webp`);
    await page.screenshot({ path: p1440, type: 'webp', fullPage: true });
    md += `#### Desktop (1440px)\n![Desktop](file:///${p1440.replace(/\\/g, '/')})\n\n`;

    await page.setViewport({ width: 768, height: 1024 });
    let p768 = path.join(outDir, `${safeName}_768.webp`);
    await page.screenshot({ path: p768, type: 'webp', fullPage: true });
    md += `#### Tablet (768px)\n![Tablet](file:///${p768.replace(/\\/g, '/')})\n\n`;

    await page.setViewport({ width: 375, height: 667 });
    let p375 = path.join(outDir, `${safeName}_375.webp`);
    await page.screenshot({ path: p375, type: 'webp', fullPage: true });
    md += `#### Mobile (375px)\n![Mobile](file:///${p375.replace(/\\/g, '/')})\n\n`;
  }

  await browser.close();
  fs.writeFileSync(path.join(outDir, '..', 'visual_gallery.md'), md);
  console.log('Done!');
}

capture().catch(console.error);
