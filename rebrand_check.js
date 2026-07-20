const fs = require('fs');
const path = require('path');

const dirs = [
  path.join(__dirname, 'app'),
  path.join(__dirname, 'components'),
  __dirname // for package.json
];

const patterns = [/SolarTech/i, /Jeem Energy/i, /JeemEnergy/i];

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!fullPath.includes('node_modules') && !fullPath.includes('.next') && !fullPath.includes('.git')) {
        walk(fullPath);
      }
    } else if (/\.(tsx|ts|js|jsx|json)$/.test(file) && file !== 'package-lock.json') {
      const content = fs.readFileSync(fullPath, 'utf8');
      
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        let hasJeem = false;
        let hasSolarTech = false;
        
        if (/SolarTech/i.test(line)) {
          console.log(`[SolarTech] ${fullPath}:${index + 1}`);
          console.log(`  > ${line.trim()}`);
        }
        
        if (/Jeem Energy/i.test(line) || /JeemEnergy/i.test(line)) {
          if (!/Jeem Energy Solar/i.test(line)) {
            // It has Jeem Energy but NOT Jeem Energy Solar
            // (Exclude URL links like jeemenergy.com which might not have 'Solar')
            if (!/jeemenergy\.com/i.test(line)) {
              console.log(`[Partial: Jeem Energy (No Solar)] ${fullPath}:${index + 1}`);
              console.log(`  > ${line.trim()}`);
            }
          }
        }
      });
    }
  }
}

console.log("--- START SCAN ---");
dirs.forEach(d => {
  if (d === __dirname) {
    // just check package.json
    const pkg = path.join(__dirname, 'package.json');
    if (fs.existsSync(pkg)) {
      const content = fs.readFileSync(pkg, 'utf8');
      const lines = content.split('\n');
      lines.forEach((line, index) => {
        if (/SolarTech/i.test(line)) {
          console.log(`[SolarTech] package.json:${index + 1}`);
          console.log(`  > ${line.trim()}`);
        }
        if (/Jeem Energy/i.test(line) && !/Jeem Energy Solar/i.test(line)) {
          console.log(`[Partial: Jeem Energy (No Solar)] package.json:${index + 1}`);
          console.log(`  > ${line.trim()}`);
        }
      });
    }
  } else {
    walk(d);
  }
});
console.log("--- END SCAN ---");
