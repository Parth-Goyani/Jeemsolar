const fs = require('fs');
const path = require('path');

// 1. Contrast: Contact.module.css
const contactCssPath = path.join(__dirname, 'app/contact/Contact.module.css');
if (fs.existsSync(contactCssPath)) {
  let content = fs.readFileSync(contactCssPath, 'utf8');
  content = content.replace(/color: var\(--navy-500\);/g, 'color: var(--navy-700);');
  content = content.replace(/color: #64748B;/g, 'color: var(--navy-700);'); // if standard gray is used
  fs.writeFileSync(contactCssPath, content);
  console.log('Patched Contact.module.css contrast');
}

// 2. Contrast: Career.module.css
const careerCssPath = path.join(__dirname, 'app/career/Career.module.css');
if (fs.existsSync(careerCssPath)) {
  let content = fs.readFileSync(careerCssPath, 'utf8');
  content = content.replace(/color: var\(--navy-500\);/g, 'color: var(--navy-700);');
  fs.writeFileSync(careerCssPath, content);
  console.log('Patched Career.module.css contrast');
}

// 3. LCP: Add preload link to layout.tsx
const layoutPath = path.join(__dirname, 'app/layout.tsx');
if (fs.existsSync(layoutPath)) {
  let content = fs.readFileSync(layoutPath, 'utf8');
  if (!content.includes('hero-bg.png')) {
    content = content.replace(
      '<html lang="en">',
      '<html lang="en">\n      <head>\n        <link rel="preload" href="/hero-bg.png" as="image" />\n      </head>'
    );
    fs.writeFileSync(layoutPath, content);
    console.log('Patched layout.tsx LCP preload');
  }
}
