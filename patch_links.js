const fs = require('fs');
const path = require('path');

const teamPath = path.join(__dirname, 'components/Team.tsx');
if (fs.existsSync(teamPath)) {
  let content = fs.readFileSync(teamPath, 'utf8');
  content = content.replace(/href="#" className={styles\.socialIcon} aria-label="LinkedIn"/g, 'href="https://linkedin.com/company/jeem-energy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn"');
  content = content.replace(/href="#" className={styles\.socialIcon} aria-label="Facebook"/g, 'href="https://facebook.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook"');
  content = content.replace(/href="#" className={styles\.socialIcon} aria-label="Twitter"/g, 'href="https://twitter.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter"');
  fs.writeFileSync(teamPath, content);
  console.log('Fixed links in Team.tsx');
}

const contactPath = path.join(__dirname, 'app/contact/page.tsx');
if (fs.existsSync(contactPath)) {
  let content = fs.readFileSync(contactPath, 'utf8');
  content = content.replace(/href="#" className={styles\.socialIcon} aria-label="Facebook"/g, 'href="https://facebook.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook"');
  content = content.replace(/href="#" className={styles\.socialIcon} aria-label="YouTube"/g, 'href="https://youtube.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube"');
  content = content.replace(/href="#" className={styles\.socialIcon} aria-label="LinkedIn"/g, 'href="https://linkedin.com/company/jeem-energy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn"');
  fs.writeFileSync(contactPath, content);
  console.log('Fixed links in contact/page.tsx');
}
