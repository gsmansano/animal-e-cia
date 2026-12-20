import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = 'out';
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function read(file) {
  const path = join(OUT_DIR, file);
  check(existsSync(path), `${file} is missing from the export`);
  return existsSync(path) ? readFileSync(path, 'utf8') : '';
}

const html = read('index.html');
const robots = read('robots.txt');
const sitemap = read('sitemap.xml');

check(/<html[^>]*lang="pt-BR"/.test(html), 'html lang is not pt-BR');
check(/<title>[^<]{10,70}<\/title>/.test(html), 'title is missing or not 10-70 characters');
check((html.match(/<h1[\s>]/g) ?? []).length === 1, 'page must have exactly one h1');
const SITE_URL = html.match(/<link rel="canonical" href="(https:\/\/[^"\/]+)\/?"/)?.[1] ?? '';
check(SITE_URL !== '', 'canonical link is missing or not https');
check(/<meta name="description" content="[^"]{50,}"/.test(html), 'meta description is missing or too short');
check(html.includes('property="og:image"'), 'og:image is missing');
check(!/localhost|127\.0\.0\.1/.test(html), 'export references localhost');

for (const id of ['servicos', 'sobre', 'localizacao', 'duvidas', 'contato']) {
  check(html.includes(`id="${id}"`), `section #${id} is missing`);
}

const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
check(Boolean(jsonLdMatch), 'JSON-LD script is missing');
if (jsonLdMatch) {
  try {
    const graph = JSON.parse(jsonLdMatch[1])['@graph'] ?? [];
    const types = graph.map((node) => node['@type']);
    for (const type of ['VeterinaryCare', 'WebSite', 'FAQPage']) {
      check(types.includes(type), `JSON-LD has no ${type} node`);
    }
    const faq = graph.find((node) => node['@type'] === 'FAQPage');
    const questionCount = (html.match(/<details/g) ?? []).length;
    check(faq?.mainEntity?.length === questionCount, 'FAQ JSON-LD does not match the questions on the page');
  } catch {
    check(false, 'JSON-LD is not valid JSON');
  }
}

check(/https:\/\/wa\.me\/\d+\?text=/.test(html), 'WhatsApp link with prefilled message is missing');
check(/href="tel:\+\d+"/.test(html), 'tel: link is missing');

const imagePaths = new Set(
  [...html.matchAll(/(?:src|srcSet|imageSrcSet)="([^"]+)"/g)]
    .flatMap(([, value]) => value.split(','))
    .map((entry) => entry.trim().split(/\s+/)[0])
    .filter((path) => path.startsWith('/images/'))
);
check(imagePaths.size > 0, 'no images found in the page');
for (const path of imagePaths) {
  check(existsSync(join(OUT_DIR, path)), `image ${path} is referenced but missing`);
}

check(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`), 'robots.txt does not point to the sitemap');
check(new RegExp(`<loc>${SITE_URL}/?</loc>`).test(sitemap), 'sitemap.xml does not list the home page');

if (failures.length > 0) {
  console.error(`Smoke test failed (${failures.length}):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Smoke test passed (${imagePaths.size} images checked).`);
