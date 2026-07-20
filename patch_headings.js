const fs = require('fs');
const path = require('path');

function replaceTag(filePath, targetClass, oldTag, newTag) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  const openRegex = new RegExp(`<${oldTag}([^>]*className={styles\\.${targetClass}}[^>]*)>`, 'g');
  const closeRegex = new RegExp(`</${oldTag}>`, 'g'); // Simplified, will rely on matching the block or just string replace if precise
  
  // Since we know the exact lines, a simple string replace is safer.
  content = content.replace(
    new RegExp(`<${oldTag}([^>]*className={styles\\.${targetClass}}[^>]*)>(.*?)</${oldTag}>`, 'gs'),
    `<${newTag}$1>$2</${newTag}>`
  );
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated headings in ${filePath}`);
}

const baseDir = path.join(__dirname, 'app');

// 1. /about/page.tsx
replaceTag(path.join(baseDir, 'about/page.tsx'), 'authorName', 'h4', 'h3');

// 2. /career/page.tsx
replaceTag(path.join(baseDir, 'career/page.tsx'), 'pillarTitle', 'h3', 'h2');

// 3. /life-at-company/page.tsx (Assuming pillarTitle or featureTitle)
replaceTag(path.join(baseDir, 'life-at-company/page.tsx'), 'benefitTitle', 'h3', 'h2');
replaceTag(path.join(baseDir, 'life-at-company/page.tsx'), 'valueTitle', 'h3', 'h2');

// 4. /solutions/epc/page.tsx
replaceTag(path.join(baseDir, 'solutions/epc/page.tsx'), 'featureTitle', 'h3', 'h2');

// 5. /solutions/energy-storage/page.tsx
replaceTag(path.join(baseDir, 'solutions/energy-storage/page.tsx'), 'featureTitle', 'h3', 'h2');
replaceTag(path.join(baseDir, 'solutions/energy-storage/page.tsx'), 'specTitle', 'h3', 'h2');

// 6. BlogTeaser component (used everywhere)
const blogPath = path.join(__dirname, 'components/BlogTeaser.tsx');
if (fs.existsSync(blogPath)) {
  let content = fs.readFileSync(blogPath, 'utf8');
  content = content.replace(/<h3 className={styles\.postTitle}>/g, '<h3 className={styles.postTitle}>'); // Actually BlogTeaser is H2 -> H3 which is fine
}
