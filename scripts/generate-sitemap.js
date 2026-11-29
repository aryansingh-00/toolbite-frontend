// scripts/generate-sitemap.js
// Auto-generates public/sitemap.xml by reading all data sources.
// Run via: node scripts/generate-sitemap.js
// Or automatically as part of the build process.

import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import templates from '../src/data/templates.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Static data (mirrors src/data/tools.js, blogPosts.js, content.jsx) ───────
// We maintain tool and blog slugs here to avoid bundling JSX/icon imports in Node scripts.

const TOOL_SLUGS = [
  'word-counter',
  'case-converter',
  'image-compressor',
  'image-to-pdf',
  'pdf-to-image',
  'json-formatter',
  'qr-code-generator',
  'password-generator',
  'text-to-speech',
  'lorem-ipsum-generator',
  'youtube-script-generator',
  'instagram-reel-generator',
  'midjourney-prompt-generator',
  'grammar-fixer',
  'text-improver',
  'text-length-changer',
  'tone-changer',
  'roi-calculator',
  'brand-audit',
  'backlink-checker',
  'pdf-converter',
  'color-palette-generator',
  'glassmorphism-generator',
  'unit-converter',
  'markdown-previewer',
  'base64-converter',
];

const BLOG_SLUGS = [
  'best-free-ai-tools-business',
  'how-to-build-saas-mvp',
  'ats-friendly-resume-tips',
  'web-app-vs-mobile-app',
  'top-ai-content-generators',
  'hire-app-developers-guide',
  'boost-website-speed',
  'future-of-ai-in-saas',
  'landing-page-design-tips',
  'career-change-resume-guide'
];

const SERVICE_SLUGS = [
  'app-development',
  'web-development',
  'ecommerce-development',
  'ux-ui-redesign',
  'portfolio-design',
  'landing-page-design',
  'branding-services',
  'saas-development',
  'web-maintenance',
  'api-integration',
  'data-analytics',
  'auth-security',
  'headless-cms',
  'website-builder'
];

const PORTFOLIO_SLUGS = [
  'dressify-ai-fashion-virtual-styling-app',
  'dailyspark-daily-motivation-mindfulness',
  'nexus-financial-operating-system',
  'aura-premium-streetwear',
  'quantix-ai-landing-platform',
  'the-monarch-group',
  'vitality-health-portal',
  'visionary-studio-labs',
  'stylekat-salon',
  'bytesool',
  'stride-habit-tracking',
  'lumina-fine-dining',
  'swiftcart-quick-commerce',
  'nebula-cloud-infrastructure',
  'zenith-luxury-automotive',
  'orbit-space-logistics',
  'terra-sustainable-energy',
  'pulse-wearable-health'
];

// ─────────────────────────────────────────────────────────────────────────────

const DOMAIN = 'https://www.toolbite.in';
const TODAY = new Date().toISOString().split('T')[0]; // e.g. 2026-04-08

function url(loc, priority, changefreq = 'weekly', lastmod = TODAY) {
  return `  <url>
    <loc>${DOMAIN}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const entries = [
  // Static core pages
  url('/',                 '1.0', 'weekly'),
  url('/templates',        '0.9', 'weekly'),
  url('/tools',            '0.9', 'weekly'),
  url('/about',            '0.7', 'monthly'),
  url('/contact',          '0.7', 'monthly'),
  url('/blog',             '0.8', 'weekly'),
  url('/start-project',    '0.9', 'monthly'),
  url('/partners',         '0.7', 'monthly'),
  url('/become-a-tester',  '0.8', 'weekly'),
  url('/portfolio',        '0.9', 'weekly'),

  // Commercial service landing pages
  ...SERVICE_SLUGS.map(slug => url(`/services/${slug}`, '0.8', 'monthly')),

  // Legal pages
  url('/privacy-policy',   '0.3', 'yearly'),
  url('/terms-of-service', '0.3', 'yearly'),
  url('/cookie-policy',    '0.3', 'yearly'),
  url('/disclaimer',       '0.3', 'yearly'),

  // All tool pages
  ...TOOL_SLUGS.map(slug => url(`/tools/${slug}`, '0.8', 'weekly')),

  // All blog posts
  ...BLOG_SLUGS.map(slug => url(`/blog/${slug}`, '0.7', 'monthly')),

  // All portfolio case studies
  ...PORTFOLIO_SLUGS.map(slug => url(`/portfolio/${slug}`, '0.7', 'monthly')),

  // All template detail pages (dynamically sourced from templates.js)
  ...templates.map(t => url(`/template/${t._id}`, '0.8', 'monthly')),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${entries.join('\n\n')}

</urlset>
`;

const outputPath = resolve(__dirname, '../public/sitemap.xml');
writeFileSync(outputPath, sitemap, 'utf-8');

console.log(`✅ Sitemap generated with ${entries.length} URLs → public/sitemap.xml`);
