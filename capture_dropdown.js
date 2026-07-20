const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function capture() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto('http://localhost:3011/', { waitUntil: 'load', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  
  // Find the 'Solutions' nav item
  const elements = await page.$$('li');
  let solutionsItem = null;
  for (const el of elements) {
    const text = await page.evaluate(e => e.textContent, el);
    if (text.includes('Solutions')) {
      solutionsItem = el;
      break;
    }
  }

  const outDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  if (solutionsItem) {
    // Hover over it to open dropdown
    await solutionsItem.hover();
    await new Promise(r => setTimeout(r, 1000)); // wait for animation
    
    // Screenshot
    await page.screenshot({ path: path.join(outDir, 'dropdown_solutions_open.webp'), type: 'webp' });

    // Hover over first item in dropdown
    const dropLinks = await solutionsItem.$$('a');
    if (dropLinks.length > 0) {
      await dropLinks[0].hover();
      await new Promise(r => setTimeout(r, 500));
      await page.screenshot({ path: path.join(outDir, 'dropdown_solutions_hover.webp'), type: 'webp' });
    }

  } else {
    console.log("Could not find Solutions link");
  }

  await browser.close();
  console.log("Done!");
}

capture().catch(console.error);
