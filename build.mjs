import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const image = 'previews/wallpaper-preview.jpg';
const html = readFileSync('wallpaper.html', 'utf8');
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const imageURL = host ? new URL(image, `https://${host}`).href : image;

// Emit absolute image URLs in the initial HTML for social crawlers.
mkdirSync('dist/previews', { recursive: true });
copyFileSync('favicon.svg', 'dist/favicon.svg');
copyFileSync(image, 'dist/' + image);
writeFileSync('dist/index.html', html.replaceAll(`content="${image}"`, `content="${imageURL}"`));
