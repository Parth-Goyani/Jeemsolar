const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const routes = ['/', '/about', '/contact'];
const baseUrl = 'http://localhost:3010';
const resultsDir = path.join(__dirname, 'lighthouse_results');

if (!fs.existsSync(resultsDir)) {
  fs.mkdirSync(resultsDir);
}

let markdownReport = "# Lighthouse Audit Report\n\n";

for (const route of routes) {
  console.log(`Auditing ${route}...`);
  const safeRouteName = route === '/' ? 'home' : route.replace(/\//g, '_');
  const outputPath = path.join(resultsDir, `${safeRouteName}.json`);
  const url = `${baseUrl}${route}`;
  
  try {
    // Run lighthouse via npx
    execSync(`npx --yes lighthouse ${url} --output json --output-path "${outputPath}" --chrome-flags="--headless --no-sandbox"`, { stdio: 'inherit' });
    
    // Parse results
    const lhData = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
    const categories = lhData.categories;
    
    markdownReport += `## Page: ${url}\n`;
    markdownReport += `### Scores:\n`;
    markdownReport += `- **Performance**: ${Math.round(categories.performance.score * 100)}\n`;
    markdownReport += `- **Accessibility**: ${Math.round(categories.accessibility.score * 100)}\n`;
    markdownReport += `- **Best Practices**: ${Math.round(categories['best-practices'].score * 100)}\n`;
    markdownReport += `- **SEO**: ${Math.round(categories.seo.score * 100)}\n\n`;
    
    markdownReport += `### Top Issues:\n`;
    
    // Check specific audits as requested
    const audits = lhData.audits;
    
    // Unoptimized Images
    if (audits['uses-optimized-images'] && audits['uses-optimized-images'].score !== 1) {
      markdownReport += `- ⚠️ **Unoptimized Images**: ${audits['uses-optimized-images'].displayValue}\n`;
    }
    
    // Render-blocking resources
    if (audits['render-blocking-resources'] && audits['render-blocking-resources'].score !== 1) {
      markdownReport += `- ⚠️ **Render-Blocking Resources**: ${audits['render-blocking-resources'].displayValue}\n`;
    }
    
    // Layout Shift
    if (audits['cumulative-layout-shift'] && parseFloat(audits['cumulative-layout-shift'].displayValue) > 0.1) {
      markdownReport += `- ⚠️ **Layout Shift**: CLS is ${audits['cumulative-layout-shift'].displayValue}\n`;
    }
    
    // Color Contrast
    if (audits['color-contrast'] && audits['color-contrast'].score !== 1) {
      markdownReport += `- ⚠️ **Color Contrast Failures**: Found ${audits['color-contrast'].details?.items?.length || 'some'} elements with insufficient contrast.\n`;
    }
    
    // Keyboard navigation/focus
    if (audits['focusable-controls'] && audits['focusable-controls'].score !== 1) {
      markdownReport += `- ⚠️ **Keyboard Navigation**: Some controls are not focusable.\n`;
    }
    if (audits['custom-control-roles'] && audits['custom-control-roles'].score !== 1) {
      markdownReport += `- ⚠️ **ARIA/Keyboard Issues**: Custom controls have missing roles/keyboard support.\n`;
    }
    
    // General errors
    const failedAudits = Object.values(audits).filter(a => a.score !== null && a.score < 0.9 && a.scoreDisplayMode === 'numeric');
    if (failedAudits.length > 0) {
      markdownReport += `- **Other Flagged Issues:**\n`;
      failedAudits.slice(0, 3).forEach(a => {
        markdownReport += `  - ${a.title}\n`;
      });
    }
    
    markdownReport += '\n---\n\n';
    
  } catch (error) {
    console.error(`Failed to audit ${route}`, error.message);
    markdownReport += `## Page: ${url}\n- ❌ **Error**: Failed to run Lighthouse audit.\n\n`;
  }
}

fs.writeFileSync(path.join(__dirname, 'lighthouse_report.md'), markdownReport);
console.log("Done! Written to lighthouse_report.md");
