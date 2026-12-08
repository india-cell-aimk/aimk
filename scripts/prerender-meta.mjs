import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    route: 'about',
    title: 'About AIMK — Identity, Flag, Charter & Principles | Ahilaindiyarmakkalkatchi',
    description:
      'Learn about Ahilaindiyarmakkalkatchi (AIMK), its all-India institutional identity, official flag symbolism, Thiruvalluvar emblem, and constitutional charter.',
  },
  {
    route: 'vision',
    title: 'Vision, Mission & National Framework | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Official national vision, grassroots participatory mission, core values, and six policy pillars of Ahilaindiyarmakkalkatchi (AIMK).',
  },
  {
    route: 'leadership',
    title: 'Party Leadership & National Executive | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Profile of National President PMK Senthilkumar, National Executive Committee, Central Secretariat, and specialised national wings of AIMK.',
  },
  {
    route: 'organisation',
    title: 'National Organisation & Six Zones | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Explore the multi-tier organisational hierarchy of AIMK spanning National Executive, State & UT Committees, District Units, and six geographical zones.',
  },
  {
    route: 'committees',
    title: 'Committees Directory | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Searchable directory of AIMK organisational structure, six national zones, state and district coordination frameworks across India.',
  },
  {
    route: 'policies',
    title: 'National Policy Portal — Six Pillars | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Comprehensive policy charters on Education, Universal Primary Healthcare, Farmers & Water Security, Employment & MSMEs, Governance, and Women & Social Justice.',
  },
  {
    route: 'news',
    title: 'Latest News & Official Announcements | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Official news updates, organisational notices, policy briefings, and portal announcements from Ahilaindiyarmakkalkatchi (AIMK).',
  },
  {
    route: 'press-releases',
    title: 'Official Press Releases & Statements | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Formal archive of official statements, foundational policy communiques, and communications desk verification for Ahilaindiyarmakkalkatchi.',
  },
  {
    route: 'events',
    title: 'Events & Public Programmes | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Official public engagement programmes, policy conferences, and civic dialogue frameworks published by Ahilaindiyarmakkalkatchi (AIMK).',
  },
  {
    route: 'gallery',
    title: 'Photo Gallery & Official Flag Artwork | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Official AIMK flag artwork, institutional brand visual specifications, and public-life media gallery archive.',
  },
  {
    route: 'videos',
    title: 'Video Gallery & Official Media | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Official AIMK flag reveal animation and digital media broadcasts curated by the National Communications Board.',
  },
  {
    route: 'channels',
    title: 'Official Digital Channels | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Verified official digital destinations and social communication channels of Ahilaindiyarmakkalkatchi (AIMK).',
  },
  {
    route: 'contact',
    title: 'Contact National Secretariat | Ahilaindiyarmakkalkatchi (AIMK)',
    description:
      'Contact the AIMK Central Secretariat in New Delhi & Chennai, press verification desk, and citizen communication interface.',
  },
  {
    route: 'join',
    title: 'Join AIMK — Citizen Participation & Membership Information',
    description:
      'Informational guide on connecting with Ahilaindiyarmakkalkatchi (AIMK), civic participation, and contacting the National Secretariat.',
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

for (const item of routes) {
  let html = template;
  const canonical = `https://aimk.in/${item.route}`;
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(item.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${esc(item.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${esc(item.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${esc(item.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );

  const routeDir = path.join(distDir, item.route);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
}

fs.writeFileSync(path.join(distDir, '404.html'), template, 'utf8');
console.log(`Generated ${routes.length} static route shells and 404.html`);
