const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const excludeDirs = ['.next', 'node_modules', '.git', '.gemini'];

const replacements = [
  { search: /life-at-solartech/g, replace: 'life-at-company' },
  { search: /SolarTech's/g, replace: "Jeem Energy Solar's" },
  { search: /SolarTech’s/g, replace: "Jeem Energy Solar’s" },
  { search: /SolarTech/g, replace: 'Jeem Energy Solar' },
  { search: /SOLARTECH/g, replace: 'JEEM ENERGY SOLAR' },
  { search: /solartech\.com/g, replace: 'jeemenergy.com' },
  { search: /solartech_scaffold/g, replace: 'jeem-energy-solar' },
  { search: /solartech/g, replace: 'jeem-energy-solar' }
];

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!excludeDirs.includes(file)) {
        walk(fullPath);
      }
    } else {
      const ext = path.extname(fullPath);
      if (['.ts', '.tsx', '.js', '.jsx', '.css', '.json', '.md'].includes(ext)) {
        // Skip rename.js to not overwrite itself during execution
        if (file === 'rename.js') continue;

        let content = fs.readFileSync(fullPath, 'utf8');
        let newContent = content;
        
        for (const { search, replace } of replacements) {
          newContent = newContent.replace(search, replace);
        }

        if (content !== newContent) {
          fs.writeFileSync(fullPath, newContent, 'utf8');
          console.log(`Updated: ${fullPath}`);
        }
      }
    }
  }
}

walk(rootDir);
console.log("Done.");
