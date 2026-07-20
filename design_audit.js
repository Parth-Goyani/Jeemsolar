const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, 'app');
const innerPages = [
  'about',
  'leadership',
  'awards-certification',
  'manufacturing',
  'career',
  'contact',
  'life-at-company',
  'network',
  'solutions/epc',
  'solutions/energy-storage',
  'solutions/green-hydrogen'
];

let report = "--- DESIGN AUDIT REPORT ---\n";

innerPages.forEach(route => {
  const pagePath = path.join(appDir, route, 'page.tsx');
  if (fs.existsSync(pagePath)) {
    const content = fs.readFileSync(pagePath, 'utf8');
    if (!content.includes('PageHero')) {
      report += `[NO PAGEHERO] ${route}\n`;
    }
  }
});

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!fullPath.includes('node_modules') && !fullPath.includes('.next')) {
        walk(fullPath);
      }
    } else if (/\.(css)$/.test(file)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('box-shadow') || content.includes('drop-shadow')) {
        report += `[SHADOW FOUND] ${fullPath}\n`;
      }
      if (content.includes('orange') || content.includes('yellow')) {
        report += `[OLD ACCENT COLOR] ${fullPath}\n`;
      }
    } else if (/\.(tsx|ts|jsx)$/.test(file)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('shadow-') && !content.includes('shadow-none')) {
        report += `[TAILWIND SHADOW] ${fullPath}\n`;
      }
    }
  }
}

walk(appDir);
walk(path.join(__dirname, 'components'));

console.log(report);
