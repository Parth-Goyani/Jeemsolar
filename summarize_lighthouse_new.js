const fs = require('fs');

const files = [
  { name: 'Home', path: 'lighthouse_home_new.json' },
  { name: 'Manufacturing', path: 'lighthouse_mfg_new.json' },
  { name: 'Contact', path: 'lighthouse_contact_new.json' }
];

files.forEach(file => {
  if (!fs.existsSync(file.path)) {
    console.log(`${file.name}: Still running or failed.`);
    return;
  }
  
  const data = JSON.parse(fs.readFileSync(file.path, 'utf8'));
  const getScore = (cat) => data.categories[cat] ? (data.categories[cat].score * 100).toFixed(0) : 'N/A';
  
  console.log(`\n=== ${file.name} (After Fixes) ===`);
  console.log(`SEO: ${getScore('seo')}`);
  console.log(`Accessibility: ${getScore('accessibility')}`);
});
