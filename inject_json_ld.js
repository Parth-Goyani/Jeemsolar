const fs = require('fs');
const path = require('path');

const PAGES = [
  { path: 'app/about/page.tsx', title: 'About Us' },
  { path: 'app/leadership/page.tsx', title: 'Leadership' },
  { path: 'app/awards-certification/page.tsx', title: 'Awards & Certification' },
  { path: 'app/manufacturing/page.tsx', title: 'Manufacturing' },
  { path: 'app/solutions/epc/page.tsx', title: 'EPC' },
  { path: 'app/solutions/energy-storage/page.tsx', title: 'Energy Storage' },
  { path: 'app/solutions/green-hydrogen/page.tsx', title: 'Green Hydrogen' },
  { path: 'app/life-at-company/page.tsx', title: 'Life at Jeem Energy Solar' },
  { path: 'app/career/page.tsx', title: 'Career' },
  { path: 'app/network/page.tsx', title: 'Network' },
  { path: 'app/contact/page.tsx', title: 'Contact Us' }
];

PAGES.forEach(page => {
  const fullPath = path.join('C:/Users/hp/Desktop/demo_final', page.path);
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    return;
  }
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Format the url properly from the path (e.g. app/solutions/epc/page.tsx -> /solutions/epc)
  let route = page.path.replace('app/', '/').replace('/page.tsx', '');
  
  const scriptTag = `
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeemenergy.com/" },
              { "@type": "ListItem", "position": 2, "name": "${page.title}", "item": "https://jeemenergy.com${route}" }
            ]
          })
        }}
      />`;

  // Find <main className={styles.main}> and insert after it
  const searchString = '<main className={styles.main}>';
  if (content.includes(searchString) && !content.includes('@type": "BreadcrumbList"')) {
    content = content.replace(searchString, `${searchString}${scriptTag}`);
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Updated ${page.path}`);
  } else {
    console.log(`Skipped ${page.path} (already updated or <main> not found)`);
  }
});
