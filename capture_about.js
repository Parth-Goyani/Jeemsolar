const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function capture() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const outDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  const mode = process.argv[2] || 'before';

  await page.goto(`http://localhost:3000/`, { waitUntil: 'load', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  
  await page.screenshot({ path: path.join(outDir, `homepage_about_${mode}.webp`), type: 'webp', fullPage: true });

  await browser.close();
  console.log(`Done capture_about.js ${mode}!`);
}

capture().catch(console.error);
