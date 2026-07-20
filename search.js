const fs = require('fs');
const path = require('path');

const dirs = [
  path.join(__dirname, 'app'),
  path.join(__dirname, 'components')
];

const patterns = [/TransitionLink/, /PageTransition/, /Preloader/, /loading/i, /Suspense/];

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (/\.(tsx|ts|js|jsx)$/.test(file)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      for (const pattern of patterns) {
        if (pattern.test(content)) {
          console.log(`Found ${pattern} in ${fullPath}`);
        }
      }
    }
  }
}

dirs.forEach(walk);
