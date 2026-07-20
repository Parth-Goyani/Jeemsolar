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

const viewports = [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 }
];

async function run() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const results = [];

  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir);

  for (const route of routes) {
    const pageData = {
      route,
      consoleErrors: [],
      hydrationWarnings: [],
      hasOverlay: false,
      links: [],
      issues: []
    };

    const page = await browser.newPage();
    
    page.on('console', msg => {
      const text = msg.text();
      if (msg.type() === 'error') {
        if (text.includes('Hydration') || text.includes('Minified React error #418') || text.includes('Minified React error #423')) {
          pageData.hydrationWarnings.push(text);
        } else {
          pageData.consoleErrors.push(text);
        }
      }
    });

    try {
      await page.goto(`http://localhost:3007${route}`, { waitUntil: 'networkidle0' });
    } catch (e) {
      pageData.consoleErrors.push(`Failed to load: ${e.message}`);
    }

    // Check overlays
    const overlays = await page.$$eval('*', elements => {
      return elements.filter(el => {
        const style = window.getComputedStyle(el);
        return (style.position === 'fixed' || style.position === 'absolute') &&
               parseInt(style.zIndex) > 100 &&
               style.width === window.innerWidth + 'px' &&
               style.height === window.innerHeight + 'px' &&
               style.opacity !== '0' &&
               style.display !== 'none' &&
               style.visibility !== 'hidden' &&
               el.tagName !== 'HEADER' && el.tagName !== 'NAV';
      }).map(el => el.className || el.tagName);
    });

    if (overlays.length > 0) {
      pageData.hasOverlay = true;
      pageData.issues.push(`Possible overlay found: ${overlays.join(', ')}`);
    }

    // Screenshots
    for (const vp of viewports) {
      await page.setViewport(vp);
      // Wait a bit for layout to settle
      await new Promise(r => setTimeout(r, 500));
      const safeRoute = route === '/' ? 'home' : route.replace(/\//g, '_');
      await page.screenshot({ path: path.join(screenshotDir, `${safeRoute}_${vp.width}.png`) });
    }

    // Check links
    const links = await page.$$eval('a, button', elements => {
      return elements.map(el => {
        return {
          tag: el.tagName,
          text: el.innerText.trim().substring(0, 30),
          href: el.getAttribute('href')
        };
      });
    });

    for (const link of links) {
      if (link.tag === 'A') {
        if (!link.href || link.href === '#' || link.href === '' || link.href === 'null') {
          pageData.issues.push(`Link without proper href ("${link.text.replace(/\n/g, '')}": ${link.href})`);
        }
      }
    }

    // Check if main content is empty
    const mainContent = await page.$eval('main', el => el.innerHTML).catch(() => '');
    if (!mainContent.trim()) {
      pageData.issues.push("Main element is empty");
    }

    results.push(pageData);
    await page.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'crawl_results.json'), JSON.stringify(results, null, 2));
  console.log("Crawl complete. Results saved to crawl_results.json.");
}

run().catch(console.error);
