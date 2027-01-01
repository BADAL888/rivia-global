import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const siteUrl = 'https://riviaglobal.com';

const routes = [
  {
    slug: 'about',
    title: 'About Us | Rivia Global',
    description:
      'Learn about Rivia Global, our agricultural roots in Bihar, India, family stewardship values, and transparent commitment to international Makhana buyers.',
  },
  {
    slug: 'products',
    title: 'Our Products | Rivia Global',
    description:
      'Explore Rivia Global export grade 5 Suta, 6 Suta, and 6+ Suta Indian Makhana (Euryale ferox) sourced from Bihar, India.',
  },
  {
    slug: 'quality',
    title: 'Quality Assurance | Rivia Global',
    description:
      'Review our six stage Makhana handling workflow covering clean selection, hygienic sorting, moisture vigilance, packaging, and documentation.',
  },
  {
    slug: 'markets',
    title: 'Export & Global Markets | Rivia Global',
    description:
      'Bulk supply coordination, buyer specified packaging, and export documentation support for international Makhana importers and food brands.',
  },
  {
    slug: 'contact',
    title: 'Contact Us & Request a Quote | Rivia Global',
    description:
      'Contact Rivia Global for B2B Indian Makhana export quotations, 5 Suta, 6 Suta, and 6+ Suta grade availability, and bulk packaging coordination.',
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy | Rivia Global',
    description:
      'How Rivia Global handles business contact details and export enquiries submitted through our export enquiry desk.',
  },
];

function escapeAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const route of routes) {
  const canonical = `${siteUrl}/${route.slug}`;
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeAttr(route.title)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(route.description)}" />`
  );
  if (/<link\s+rel="canonical"/.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`
    );
  } else {
    html = html.replace(
      '</head>',
      `    <link rel="canonical" href="${canonical}" />\n  </head>`
    );
  }

  const routeDir = path.join(distDir, route.slug);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
}

fs.copyFileSync(templatePath, path.join(distDir, '404.html'));
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

console.log(`Generated ${routes.length} route index.html files, 404.html, and .nojekyll in dist/.`);
