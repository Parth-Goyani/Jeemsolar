const fs = require('fs');

const files = [
  { name: 'Home', path: 'lighthouse_home.json' },
  { name: 'Manufacturing', path: 'lighthouse_mfg.json' },
  { name: 'Contact', path: 'lighthouse_contact.json' }
];

files.forEach(file => {
  if (!fs.existsSync(file.path)) {
    console.log(`${file.name}: Still running or failed.`);
    return;
  }
  
  const data = JSON.parse(fs.readFileSync(file.path, 'utf8'));
  const getScore = (cat) => data.categories[cat] ? (data.categories[cat].score * 100).toFixed(0) : 'N/A';
  
  console.log(`\n=== ${file.name} ===`);
  console.log(`Performance: ${getScore('performance')}`);
  console.log(`Accessibility: ${getScore('accessibility')}`);
  console.log(`Best Practices: ${getScore('best-practices')}`);
  console.log(`SEO: ${getScore('seo')}`);

  // Find top 5 issues across audits
  const issues = Object.values(data.audits)
    .filter(a => a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'manual' && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'informative')
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
    .map(a => `${a.title} (${a.id}): ${a.displayValue || a.explanation || 'Failed'}`);
    
  console.log('\nTop 5 Issues:');
  issues.forEach(i => console.log(`- ${i}`));

  // Check specific CLS and render blocking
  const cls = data.audits['cumulative-layout-shift'];
  if (cls) {
    console.log(`\nCLS: ${cls.displayValue}`);
  }
  
  const renderBlocking = data.audits['render-blocking-resources'];
  if (renderBlocking && renderBlocking.details && renderBlocking.details.items.length > 0) {
    console.log('\nRender Blocking Resources:');
    renderBlocking.details.items.forEach(item => {
      console.log(`- ${item.url}`);
    });
  }

  const imagesUnoptimized = data.audits['modern-image-formats'];
  if (imagesUnoptimized && imagesUnoptimized.details && imagesUnoptimized.details.items.length > 0) {
    console.log('\nUnoptimized Image Formats:');
    imagesUnoptimized.details.items.forEach(item => {
      console.log(`- ${item.url}`);
    });
  }
});
