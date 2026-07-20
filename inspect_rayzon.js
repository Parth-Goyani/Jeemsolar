const puppeteer = require('puppeteer');

async function inspect() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto('https://rayzonsolar.com/', { waitUntil: 'networkidle2', timeout: 30000 });
  
  const results = await page.evaluate(() => {
    // Top State
    const navLinks = Array.from(document.querySelectorAll('a, li')).filter(el => {
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && el.textContent.trim().length > 0;
    });
    
    // Find a likely nav link (top of page, in a nav or header)
    const header = document.querySelector('header, nav, .navbar');
    let linkStyle = { fontSize: 'unknown', color: 'unknown', padding: 'unknown' };
    if (header) {
       const link = header.querySelector('a');
       if (link) {
         const style = window.getComputedStyle(link);
         linkStyle = { fontSize: style.fontSize, color: style.color, fontWeight: style.fontWeight };
       }
    }
    
    // Scroll down
    window.scrollBy(0, 300);
    return new Promise(resolve => {
      setTimeout(() => {
        let scrolledStyle = { fontSize: 'unknown', color: 'unknown', bg: 'unknown' };
        if (header) {
           const sLink = header.querySelector('a');
           if (sLink) {
             const style = window.getComputedStyle(sLink);
             const hStyle = window.getComputedStyle(header);
             scrolledStyle = { fontSize: style.fontSize, color: style.color, bg: hStyle.backgroundColor };
           }
        }
        resolve({ top: linkStyle, scrolled: scrolledStyle });
      }, 1000);
    });
  });
  
  console.log("RAYZON INSPECT RESULTS:");
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
}

inspect().catch(console.error);
