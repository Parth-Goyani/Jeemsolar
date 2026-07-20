const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const http = require('http');

const routes = [
  '/', '/about', '/leadership', '/awards-certification', '/manufacturing', 
  '/solutions/epc', '/solutions/energy-storage', '/solutions/green-hydrogen', 
  '/life-at-company', '/career', '/network', '/contact'
];
const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 }
];
const baseUrl = 'http://localhost:3000';
const report = [];

// Helper to check 404 links
async function checkLink(url) {
  if (url.startsWith('mailto:') || url.startsWith('tel:')) return true;
  try {
    const res = await fetch(url.startsWith('/') ? baseUrl + url : url, { method: 'HEAD' });
    return res.ok;
  } catch(e) {
    return false;
  }
}

async function isServerRunning() {
  return new Promise((resolve) => {
    http.get(baseUrl, (res) => {
      resolve(true);
    }).on('error', (e) => {
      resolve(false);
    });
  });
}

async function run() {
  const running = await isServerRunning();
  if (!running) {
    console.error("Server is not running on port 3000. Please start 'npm run dev'.");
    process.exit(1);
  }

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  for (const route of routes) {
    const findings = [];
    const url = baseUrl + route;
    console.log(`Crawling ${url}...`);

    let consoleErrors = [];
    
    // Listen for console errors
    const consoleHandler = msg => {
      if (msg.type() === 'error' || msg.type() === 'warning') {
        consoleErrors.push(msg.text());
      }
    };
    page.on('console', consoleHandler);

    try {
      const response = await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      if (!response || !response.ok()) {
         findings.push({ issue: `Page load failed with status ${response ? response.status() : 'unknown'}`, severity: 'Critical' });
      }
    } catch (e) {
       findings.push({ issue: `Page load error: ${e.message}`, severity: 'Critical' });
       report.push({ page: route, issues: findings });
       continue;
    }

    // Process console errors
    const dedupedErrors = [...new Set(consoleErrors)];
    dedupedErrors.forEach(err => {
       if (err.includes('Hydration') || err.includes('Text content did not match')) {
           findings.push({ issue: `Hydration Warning`, severity: 'Visual' });
       } else if (err.includes('404')) {
           findings.push({ issue: `404 Error in console`, severity: 'Critical' });
       } else if (err.toLowerCase().includes('error')) {
           findings.push({ issue: `Console Error logged`, severity: 'Minor' });
       }
    });
    
    // Stop listening to console for this page
    page.off('console', consoleHandler);

    // Screenshots
    for (const vp of viewports) {
      await page.setViewport({ width: vp.width, height: vp.height });
      await new Promise(r => setTimeout(r, 500)); // wait for animations
      const cleanRouteName = route === '/' ? 'home' : route.replace(/\//g, '_');
      const filename = `C:/Users/hp/.gemini/antigravity-ide/brain/8df5e61f-5920-4a10-bf55-a45811548bea/${cleanRouteName}_${vp.name}.png`;
      await page.screenshot({ path: filename, fullPage: false });
    }

    // Check images
    const images = await page.$$eval('img', imgs => imgs.map(img => ({ src: img.src, alt: img.getAttribute('alt') })));
    
    // deduplicate missing alt tags (we don't need 10 missing alt tags to crowd the table)
    let missingAltCount = 0;
    images.forEach(img => {
       if (!img.src) {
           findings.push({ issue: `Image missing src`, severity: 'Critical' });
       }
       if (img.alt === undefined || img.alt === null || img.alt.trim() === '') {
           missingAltCount++;
       }
    });
    
    if (missingAltCount > 0) {
      findings.push({ issue: `Missing alt attribute on ${missingAltCount} image(s)`, severity: 'Minor' });
    }

    // Check links
    const links = await page.$$eval('a', anchors => anchors.map(a => a.getAttribute('href')));
    const dedupedLinks = [...new Set(links)];
    
    let hashLinksCount = 0;
    for (const href of dedupedLinks) {
       if (!href || href === '' || href === '#') {
           hashLinksCount++;
       } else if (href.startsWith('/')) {
         // Check internal 404s
         const ok = await checkLink(href);
         if (!ok) {
           findings.push({ issue: `404 Dead link: ${href}`, severity: 'Critical' });
         }
       }
    }
    
    if (hashLinksCount > 0) {
      findings.push({ issue: `${hashLinksCount} link(s) point to '#' or are empty`, severity: 'Visual' });
    }

    report.push({ page: route, issues: findings });
  }

  await browser.close();
  fs.writeFileSync('report.json', JSON.stringify(report, null, 2));
  console.log("Crawl complete. Report written to report.json");
}

run();
