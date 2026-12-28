/**
 * Erzeugt den statischen Branchen-Blog /blog/kfz-werkstatt-gefahrstoff-blog.html aus
 * `config/seo/gemini-cro-2026-12-28.ts` (kein Redirect-Stub).
 */
import fs from 'node:fs';
import path from 'node:path';
import { KFZ_WERKSTATT_BLOG_PATH } from '@/config/seo/gemini-cro-2026-12-28';
import { renderKfzWerkstattBlogHtml } from '@/lib/static-html/render-kfz-werkstatt-blog';

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, KFZ_WERKSTATT_BLOG_PATH.slice(1));
const LEGACY_DIR = path.join(ROOT, 'blog', 'kfz-werkstatt-gefahrstoff-blog');

const html = renderKfzWerkstattBlogHtml();
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, html, 'utf8');
console.log(`✓ ${KFZ_WERKSTATT_BLOG_PATH}`);

const legacyIndex = path.join(LEGACY_DIR, 'index.html');
if (fs.existsSync(legacyIndex)) {
  fs.rmSync(legacyIndex);
  console.log('✓ entfernt blog/kfz-werkstatt-gefahrstoff-blog/index.html (Redirect-Legacy)');
  if (fs.readdirSync(LEGACY_DIR).length === 0) {
    fs.rmdirSync(LEGACY_DIR);
  }
}