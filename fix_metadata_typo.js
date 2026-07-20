const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'app');
const routes = [
  'about',
  'awards-certification',
  'career',
  'contact',
  'leadership',
  'life-at-company',
  'manufacturing',
  'network',
  'solutions/energy-storage',
  'solutions/epc',
  'solutions/green-hydrogen'
];

for (const route of routes) {
  const layoutPath = path.join(baseDir, route, 'layout.tsx');
  if (fs.existsSync(layoutPath)) {
    let content = fs.readFileSync(layoutPath, 'utf8');
    
    // Remove the misplaced alternates line
    content = content.replace(/\s*alternates:\s*{\s*canonical:\s*['"]\/.*?['"]\s*},/g, '');
    
    // Add it correctly at the top of the metadata object
    content = content.replace(
      'export const metadata: Metadata = {',
      `export const metadata: Metadata = {\n  alternates: { canonical: '/${route}' },`
    );
    
    fs.writeFileSync(layoutPath, content);
    console.log(`Fixed ${layoutPath}`);
  }
}
