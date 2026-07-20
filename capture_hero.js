const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const outDir = 'C:/Users/hp/.gemini/antigravity-ide/brain/8df5e61f-5920-4a10-bf55-a45811548bea/screenshots';

async function capture() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await new Promise(r => setTimeout(r, 2000));
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto(`http://localhost:3012/`, { waitUntil: 'load', timeout: 10000 });
  await new Promise(r => setTimeout(r, 2000));

  let pTop = path.join(outDir, `home_hero_navbar_top.webp`);
  await page.screenshot({ path: pTop, type: 'webp' });

  // Scroll down
  await page.evaluate(() => window.scrollBy(0, 300));
  await new Promise(r => setTimeout(r, 1000));
  
  let pScroll = path.join(outDir, `home_hero_navbar_scrolled.webp`);
  await page.screenshot({ path: pScroll, type: 'webp' });

  // Inner page to confirm it's solid
  await page.goto(`http://localhost:3012/about`, { waitUntil: 'load', timeout: 10000 });
  await new Promise(r => setTimeout(r, 1000));
  let pInner = path.join(outDir, `inner_navbar_solid.webp`);
  await page.screenshot({ path: pInner, type: 'webp' });

  await browser.close();
  
  const md = `# Navbar Verification\n\n` + 
             `## Homepage (Top)\n![Top](file:///${pTop.replace(/\\/g, '/')})\n\n` +
             `## Homepage (Scrolled)\n![Scrolled](file:///${pScroll.replace(/\\/g, '/')})\n\n` +
             `## Inner Page (Always Solid)\n![Inner](file:///${pInner.replace(/\\/g, '/')})\n`;
  fs.writeFileSync(path.join(outDir, '..', 'navbar_report.md'), md);
  console.log('Done!');
}

capture().catch(console.error);
