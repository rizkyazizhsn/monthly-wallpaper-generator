import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const image = 'previews/wallpaper-preview.jpg';
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const imageURL = host ? new URL(image, `https://${host}`).href : image;

mkdirSync('dist/previews', { recursive: true });
for (const asset of ['favicon.svg', 'gallery-link.css', 'device-preview.css', 'device-preview.js', 'png-export.js']) {
  copyFileSync(asset, 'dist/' + asset);
}
for (const file of readdirSync('previews')) {
  if (/\.(jpg|webp)$/i.test(file)) {
    copyFileSync('previews/' + file, 'dist/previews/' + file);
  }
}

// Keep index.html as the gallery and preserve each wallpaper's URL.
for (const page of readdirSync('.').filter(file => file.endsWith('.html'))) {
  const html = readFileSync(page, 'utf8');
  // Emit absolute image URLs in the initial HTML for social crawlers.
  writeFileSync('dist/' + page, html.replaceAll(`content="${image}"`, `content="${imageURL}"`));
}
