import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const outDir = path.join(root, 'github-pages');
const sourceAssetsDir = path.join(root, 'public', 'assets', 'aistudio');

const USED_IMAGES = [
  'image_e1b4bf09.png',
  '5_9235561e.png',
  '2_8a4a0d87.png',
  '1_1278fe8f.jpeg',
  '4_96898b9e.png',
  'mascot_stride_celebrate_1797532539883_d188188d.jpg',
  'mascot_seated_play_1797532542881_9f1b8c69.jpg',
  'mascot_curious_peek_1797532540448_41f997cb.jpg',
  'Gemini_Generated_Image_xywgjuxywgjuxywg__3__a4325c13.png',
];

// Always build with NODE_ENV=production so React uses its clean, compact production bundle
execSync('npx vite build', {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'production' },
});

let html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Inline external CSS <link rel="stylesheet" ... href="./assets/...">
html = html.replace(
  /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](?:\.\/|\/)?(assets\/[^"']+\.css)["'][^>]*>/gi,
  (_match, relPath) => {
    const css = fs.readFileSync(path.join(distDir, relPath), 'utf8');
    return `<style>${css}</style>`;
  }
);

// Extract JS bundle, strip external <script> from <head>, and place a classic <script> before </body>
let inlinedJs = '';
html = html.replace(
  /<script\b[^>]*type=["']module["'][^>]*src=["'](?:\.\/|\/)?(assets\/[^"']+\.js)["'][^>]*><\/script>\s*/gi,
  (_match, relPath) => {
    let js = fs.readFileSync(path.join(distDir, relPath), 'utf8');
    js = js.replaceAll('assets/aistudio/', '');
    js = js.replaceAll('</script', '<\\/script');
    inlinedJs += js;
    return '';
  }
);

// Remove any leftover modulepreload tags
html = html.replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*>\s*/gi, '');

// Safety checks for clean standalone GitHub Pages + local file:// execution
if (!inlinedJs) {
  throw new Error('Failed to locate built JS bundle in dist/index.html');
}
if (/import\.meta/.test(inlinedJs)) {
  throw new Error('Inlined JS still contains import.meta; cannot emit classic script.');
}
if (/\/src\/main\.tsx/.test(inlinedJs)) {
  throw new Error('Bundle appears to be dev mode (contains /src/main.tsx).');
}
if (inlinedJs.includes('{{') || inlinedJs.includes('{%')) {
  throw new Error('Bundle contains Liquid/Jekyll delimiters ({{ or {%).');
}

// Embed a crisp inline SVG favicon so GitHub Pages never logs a 404 for /favicon.ico
if (!/rel=["']icon["']/i.test(html)) {
  const favicon =
    '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 64\'%3E%3Crect width=\'64\' height=\'64\' rx=\'18\' fill=\'%2310214B\'/%3E%3Cpath d=\'M20 44V20h24v7H28v3h13v7H28v7z\' fill=\'%238BC236\'/%3E%3C/svg%3E" />';
  html = html.replace('</head>', () => `    ${favicon}\n  </head>`);
}

// Wrap in a classic script right after <div id="root"></div>
// Use a replacer function so $&, $', $` sequences inside minified JS are preserved literally
html = html.replace(
  '</body>',
  () => `    <script>${inlinedJs}</script>\n  </body>`
);

// Recreate clean github-pages/ folder with ONLY index.html + .nojekyll + the 9 used images
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');

for (const filename of USED_IMAGES) {
  const src = path.join(sourceAssetsDir, filename);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing image file: ${src}`);
  }
  fs.copyFileSync(src, path.join(outDir, filename));
}

const stats = fs.statSync(path.join(outDir, 'index.html'));
console.log(
  `Built production github-pages/index.html (${Math.round(stats.size / 1024)} KB) + ${USED_IMAGES.length} images.`
);
