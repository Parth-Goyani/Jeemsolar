const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const appDir = path.join(rootDir, 'app');
const compDir = path.join(rootDir, 'components');

// 1. Clean up layout.tsx
const layoutPath = path.join(appDir, 'layout.tsx');
let layoutContent = fs.readFileSync(layoutPath, 'utf8');
layoutContent = layoutContent.replace(/import \{ PageTransitionProvider \} from "@\/components\/PageTransition";\n/g, '');
layoutContent = layoutContent.replace(/import Preloader from "@\/components\/Preloader";\n/g, '');
layoutContent = layoutContent.replace(/<Preloader \/>\n\s*/g, '');
layoutContent = layoutContent.replace(/<PageTransitionProvider>\n/g, '');
layoutContent = layoutContent.replace(/<\/PageTransitionProvider>\n/g, '');
layoutContent = layoutContent.replace(/fallback=\{<div className="min-h-screen bg-white" \/>\}/g, 'fallback={null}');
fs.writeFileSync(layoutPath, layoutContent, 'utf8');

// 2. Replace TransitionLink across all files
function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (/\.(tsx|ts|js|jsx)$/.test(file)) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Update imports (assumes they might be slightly different paths but generally @/components/TransitionLink or relative)
      content = content.replace(/import TransitionLink from ['"].*TransitionLink['"];?\n/g, 'import Link from "next/link";\n');
      
      // Replace tags
      content = content.replace(/<TransitionLink/g, '<Link');
      content = content.replace(/<\/TransitionLink>/g, '</Link>');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

walk(appDir);
walk(compDir);

// 3. Delete files
const filesToDelete = [
  'components/Preloader.tsx',
  'components/Preloader.module.css',
  'components/PageTransition.tsx',
  'components/TransitionLink.tsx'
];

for (const file of filesToDelete) {
  const fullPath = path.join(rootDir, file);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
    console.log(`Deleted ${file}`);
  }
}

console.log("Cleanup complete.");
