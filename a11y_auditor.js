const puppeteer = require('puppeteer');
const fs = require('fs');
const https = require('https');

const PAGES = [
  '/', '/about', '/leadership', '/awards-certification', '/manufacturing',
  '/solutions/epc', '/solutions/energy-storage', '/solutions/green-hydrogen',
  '/life-at-company', '/career', '/network', '/contact'
];
const BASE_URL = 'http://localhost:3000';

async function run() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const report = {};

  for (const pagePath of PAGES) {
    const page = await browser.newPage();
    const url = `${BASE_URL}${pagePath}`;
    
    // Set mobile viewport
    await page.setViewport({ width: 375, height: 812, isMobile: true });
    
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
      
      const audit = await page.evaluate(() => {
        const issues = {
          horizontalScroll: false,
          smallTapTargets: [],
          smallFonts: [],
          keyboardIssues: []
        };

        // 1. Horizontal Scroll
        if (document.documentElement.scrollWidth > 375) {
          issues.horizontalScroll = true;
        }

        // 2. Tap Targets (>= 44px)
        const interactives = document.querySelectorAll('a, button, input, select, textarea');
        interactives.forEach(el => {
          const rect = el.getBoundingClientRect();
          // Only check visible elements
          if (rect.width > 0 && rect.height > 0) {
            if (rect.width < 44 || rect.height < 44) {
              issues.smallTapTargets.push(`Small target: ${el.tagName} "${el.textContent.trim().substring(0,20)}" (${rect.width}x${rect.height})`);
            }
          }
          
          // 4. Keyboard navigable
          const style = window.getComputedStyle(el);
          if (style.display !== 'none' && style.visibility !== 'hidden' && el.tabIndex < 0) {
            issues.keyboardIssues.push(`Not keyboard focusable: ${el.tagName} "${el.textContent.trim().substring(0,20)}"`);
          }
        });

        // 3. Readable Fonts (Check first 50 text elements to save time, >= 12px)
        const textElements = document.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6, a, li');
        textElements.forEach(el => {
          const style = window.getComputedStyle(el);
          if (style.display !== 'none' && el.textContent.trim().length > 0) {
            const fontSize = parseFloat(style.fontSize);
            if (fontSize < 12) {
              issues.smallFonts.push(`Small font (${fontSize}px): "${el.textContent.trim().substring(0,20)}"`);
            }
          }
        });

        return issues;
      });

      // Deduplicate arrays
      audit.smallTapTargets = [...new Set(audit.smallTapTargets)].slice(0, 5);
      audit.smallFonts = [...new Set(audit.smallFonts)].slice(0, 5);
      
      report[pagePath] = audit;
    } catch (e) {
      console.error(`Error on ${pagePath}: ${e.message}`);
      report[pagePath] = { error: e.message };
    } finally {
      await page.close();
    }
  }
  
  await browser.close();
  fs.writeFileSync('mobile_a11y_report.json', JSON.stringify(report, null, 2));
  console.log('Mobile & A11y Audit complete.');
}

run();
