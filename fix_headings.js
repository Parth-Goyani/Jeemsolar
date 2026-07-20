const fs = require('fs');
const path = require('path');

const lifePath = path.join('c:/Users/hp/Desktop/demo_final/app/life-at-company/page.tsx');
let lifeContent = fs.readFileSync(lifePath, 'utf8');
lifeContent = lifeContent.replace(/<h3 className=\{styles\.valueTitle\}>(.*?)<\/h3>/g, '<h2 className={styles.valueTitle}>$1</h2>');
fs.writeFileSync(lifePath, lifeContent, 'utf8');
console.log('Fixed life-at-company headings');

const careerPath = path.join('c:/Users/hp/Desktop/demo_final/app/career/page.tsx');
let careerContent = fs.readFileSync(careerPath, 'utf8');
careerContent = careerContent.replace(/<h3 className=\{styles\.perkTitle\}>(.*?)<\/h3>/g, '<h2 className={styles.perkTitle}>$1</h2>');
careerContent = careerContent.replace(/<h3 className=\{styles\.whyTitle\}>(.*?)<\/h3>/g, '<h2 className={styles.whyTitle}>$1</h2>');
fs.writeFileSync(careerPath, careerContent, 'utf8');
console.log('Fixed career headings');
