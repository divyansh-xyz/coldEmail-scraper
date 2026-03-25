const fs = require('fs');

const files = [
  'src/app/(auth)/sign-in/page.tsx',
  'src/app/(auth)/sign-up/page.tsx',
  'src/app/(dashboard)/dashboard/page.tsx',
  'src/app/(dashboard)/scraper/page.tsx',
  'src/app/(dashboard)/templates/page.tsx',
  'src/app/(dashboard)/analytics/page.tsx',
  'src/app/(dashboard)/profile/page.tsx'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  
  // Fix SVG attributes
  content = content.replace(/preserveaspectratio/gi, 'preserveAspectRatio');
  content = content.replace(/<lineargradient/gi, '<linearGradient');
  content = content.replace(/<\/lineargradient/gi, '</linearGradient');
  content = content.replace(/clip-rule/gi, 'clipRule');
  content = content.replace(/fill-rule/gi, 'fillRule');
  
  // Fix DOM attributes
  content = content.replace(/contenteditable/gi, 'contentEditable');
  content = content.replace(/autocomplete/gi, 'autoComplete');

  // Fix Handlebars double brackets mapping to an invalid React object literal
  content = content.replace(/\{\{([a-zA-Z_0-9]+)\}\}/g, `{"{{$1}}"}`);

  fs.writeFileSync(f, content);
});
console.log("Fixed JSX");
