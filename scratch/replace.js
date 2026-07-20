const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  'components/About.tsx',
  'components/Hero.tsx',
  'components/Navbar.tsx',
  'components/Footer.tsx',
  'components/Projects.tsx',
  'components/Services.tsx',
  'app/awards-certification/page.tsx',
  'app/leadership/page.tsx',
  'app/solutions/epc/page.tsx',
  'components/CallToAction.tsx',
  'app/about/page.tsx'
];

const workspaceRoot = 'c:/Users/hp/Desktop/demo_final';

filesToUpdate.forEach(relativePath => {
  const absolutePath = path.join(workspaceRoot, relativePath);
  if (fs.existsSync(absolutePath)) {
    let content = fs.readFileSync(absolutePath, 'utf8');
    
    // Replace the import
    content = content.replace(/import Link from ["']next\/link["'];?/g, 'import TransitionLink from "@/components/TransitionLink";');
    
    // Replace the opening tag
    content = content.replace(/<Link(\s|>)/g, '<TransitionLink$1');
    
    // Replace the closing tag
    content = content.replace(/<\/Link>/g, '</TransitionLink>');
    
    fs.writeFileSync(absolutePath, content, 'utf8');
    console.log(`Updated ${relativePath}`);
  } else {
    console.warn(`File not found: ${absolutePath}`);
  }
});
