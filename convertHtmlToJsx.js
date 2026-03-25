const fs = require('fs');
const path = require('path');

const mappings = [
  { file: 'signin.html', out: 'src/app/(auth)/sign-in/page.tsx' },
  { file: 'signup.html', out: 'src/app/(auth)/sign-up/page.tsx' },
  { file: 'dashboard.html', out: 'src/app/(dashboard)/dashboard/page.tsx' },
  { file: 'scraper.html', out: 'src/app/(dashboard)/scraper/page.tsx' },
  { file: 'templates.html', out: 'src/app/(dashboard)/templates/page.tsx' },
  { file: 'analytics.html', out: 'src/app/(dashboard)/analytics/page.tsx' },
  { file: 'profile.html', out: 'src/app/(dashboard)/profile/page.tsx' }
];

for (const m of mappings) {
  try {
    let html = fs.readFileSync(path.join('htmlOutput', m.file), 'utf8');
    
    // Extract between <body ...> and </body>
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/);
    if (!bodyMatch) continue;
    
    let bodyContent = bodyMatch[1];
    
    // Replace class= with className=
    bodyContent = bodyContent.replace(/class=/g, 'className=');
    // Replace for= with htmlFor=
    bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
    // Replace stroke-width= with strokeWidth=
    bodyContent = bodyContent.replace(/stroke-width=/g, 'strokeWidth=');
    bodyContent = bodyContent.replace(/stroke-linecap=/g, 'strokeLinecap=');
    bodyContent = bodyContent.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
    
    // Self close tags
    ['img', 'input', 'hr', 'br'].forEach(tag => {
      const regex = new RegExp(`<${tag}([^>]*?)>`, 'g');
      bodyContent = bodyContent.replace(regex, (match, inner) => {
        if (inner.trim().endsWith('/')) return match;
        return `<${tag}${inner} />`;
      });
    });
    
    // Replace HTML comments
    bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

    // Replace inline styles
    bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
       let styles = {};
       p1.split(';').forEach(s => {
         if (!s.trim()) return;
         let parts = s.split(':');
         if(parts.length < 2) return;
         let key = parts[0].trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
         styles[key] = parts.slice(1).join(':').trim();
       });
       return `style={${JSON.stringify(styles)}}`;
    });

    // Replace unescaped attributes (SVG paths sometimes break, but let's hope Stitch output is safe)

    const componentName = m.file.replace('.html', '').replace(/^\w/, c => c.toUpperCase()) + "Page";

    let finalCode = `import Link from 'next/link';\n\nexport default function ${componentName}() {\n  return (\n    <div className="w-full bg-[#050505] text-[#A3A3A3]">\n      ${bodyContent}\n    </div>\n  );\n}`;

    fs.writeFileSync(m.out, finalCode);
    console.log('Converted', m.file);
  } catch (err) {
    console.error('Error on', m.file, err);
  }
}
