import fs from 'fs';
import path from 'path';
import { getAllPosts } from '../lib/posts.js';

const SITE_URL = 'http://localhost:3000';

export function generateSitemap() {
  const posts = getAllPosts();

  const urls = posts
    .map(
      (post) => `
  <url>
    <loc>${SITE_URL}/posts/${post.slug}</loc>
  </url>`
    )
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
  </url>
  <url>
    <loc>${SITE_URL}/blog</loc>
  </url>
  ${urls}
</urlset>`;

  const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, sitemap);
}

generateSitemap();
