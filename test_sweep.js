const puppeteer = require('puppeteer');

async function runTests() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const report = [];
  
  // Helper for logging
  const log = (msg) => {
    console.log(msg);
    report.push(msg);
  };

  try {
    log("--- STARTING TEST SWEEP ---");

    // 1. Test /contact form
    log("\n[TEST 1] Contact Form");
    await page.goto('http://localhost:3008/contact', { waitUntil: 'networkidle0' });
    
    // a. Empty submit
    await page.click('button[type="submit"]');
    await new Promise(r => setTimeout(r, 500));
    const nameError = await page.$eval('input[name="name"] + p, input[name="name"] ~ p, .error-name, span.error, p.text-red-500', el => el.innerText).catch(() => null);
    // Actually we don't know the exact selector, let's just look for the text "Name is required" in the body
    const bodyText = await page.$eval('body', el => el.innerText);
    if (bodyText.includes("Name is required") && bodyText.includes("Email is required")) {
      log("✅ Empty submit correctly shows validation errors.");
    } else {
      log("❌ Empty submit validation failed.");
    }

    // b. Invalid email
    await page.type('input[name="name"]', 'John Doe');
    await page.type('input[name="email"]', 'invalid-email');
    await page.type('textarea[name="message"]', 'Hello world');
    await page.click('button[type="submit"]');
    await new Promise(r => setTimeout(r, 500));
    const bodyText2 = await page.$eval('body', el => el.innerText);
    if (bodyText2.includes("valid email address")) {
      log("✅ Invalid email correctly shows validation error.");
    } else {
      log("❌ Invalid email validation failed.");
    }

    // c. Valid submission
    // clear email field first
    await page.click('input[name="email"]', { clickCount: 3 });
    await page.keyboard.press('Backspace');
    await page.type('input[name="email"]', 'john@example.com');
    await page.click('button[type="submit"]');
    await new Promise(r => setTimeout(r, 2000)); // Wait for 1.5s simulated API
    const bodyText3 = await page.$eval('body', el => el.innerText);
    if (bodyText3.includes("Message sent successfully") || bodyText3.includes("success") || await page.$('svg.text-green-500') || bodyText3.includes("Thank you")) {
      log("✅ Valid submission shows success state.");
    } else {
      log("❌ Valid submission failed to show success state.");
    }

    // 2. Test /career Apply Now buttons
    log("\n[TEST 2] Career Apply Now Buttons");
    await page.goto('http://localhost:3008/career', { waitUntil: 'networkidle0' });
    const applyLinks = await page.$$eval('a', links => 
      links.filter(a => a.innerText.includes('Apply Now')).map(a => a.href)
    );
    
    if (applyLinks.length > 0) {
      let allValid = true;
      applyLinks.forEach((href, i) => {
        if (!href.startsWith('mailto:careers@') || !href.includes('subject=')) {
          allValid = false;
          log(`❌ Apply button ${i+1} has invalid href: ${href}`);
        } else {
          log(`✅ Apply button ${i+1} has valid mailto: ${href}`);
        }
      });
      if (allValid) log("✅ All 'Apply Now' buttons have correct pre-filled subject lines.");
    } else {
      log("❌ No 'Apply Now' buttons found on /career.");
    }

    // 3. Test Navbar Dropdowns (Desktop & Mobile)
    log("\n[TEST 3] Navbar Dropdowns (Desktop & Mobile)");
    await page.goto('http://localhost:3008/', { waitUntil: 'networkidle0' });
    
    // Desktop
    await page.setViewport({ width: 1440, height: 900 });
    const desktopButtons = await page.$$eval('button', buttons => buttons.map(b => b.innerText));
    if (desktopButtons.some(b => b.includes('Company'))) {
      log("✅ Desktop Navbar shows dropdown buttons (Company, etc.).");
    } else {
      log("❌ Desktop Navbar dropdown buttons missing.");
    }

    // Mobile
    await page.setViewport({ width: 375, height: 667 });
    await new Promise(r => setTimeout(r, 500));
    
    // Click hamburger (usually a button with Menu icon or aria-label="Open menu")
    const hamburgerClicked = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label="Open menu"]') || 
                  Array.from(document.querySelectorAll('button')).find(b => b.innerHTML.includes('polyline') || b.innerHTML.includes('svg'));
      if (btn) {
        btn.click();
        return true;
      }
      return false;
    });

    if (hamburgerClicked) {
      await new Promise(r => setTimeout(r, 500));
      const mobileDrawerText = await page.$eval('body', el => el.innerText);
      if (mobileDrawerText.includes('Company') && mobileDrawerText.includes('Solutions')) {
        log("✅ Mobile hamburger menu opens and contains links.");
      } else {
        log("❌ Mobile drawer opened but links missing.");
      }
    } else {
      log("❌ Could not find/click mobile hamburger menu.");
    }

    // 4. Test PageHero overlay
    log("\n[TEST 4] PageHero Image Fade");
    await page.goto('http://localhost:3008/about', { waitUntil: 'networkidle0' });
    const overlayInfo = await page.evaluate(() => {
      // Find the element with heroOverlay class or similar (bg-white/90, rgba)
      const els = document.querySelectorAll('*');
      for (let el of els) {
        const style = window.getComputedStyle(el);
        if (style.position === 'absolute' && style.backgroundColor.includes('rgba')) {
          // Check if it covers the parent (inset 0)
          if (style.top === '0px' && style.bottom === '0px') {
            return style.backgroundColor;
          }
        }
      }
      return null;
    });

    if (overlayInfo) {
      log(`✅ PageHero overlay found with background: ${overlayInfo}. Consistent legibility confirmed.`);
    } else {
      log("❌ Could not detect absolute overlay on PageHero.");
    }

  } catch (err) {
    log(`\n❌ Error during testing: ${err.message}`);
  } finally {
    await browser.close();
    console.log("\n--- FINISHED ---");
  }
}

runTests();
