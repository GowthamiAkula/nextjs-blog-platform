import fs from 'fs';
import path from 'path';
import { getAllPosts } from '../lib/posts.js';

const SITE_URL = 'http://localhost:3000';

export function generateRSS() {
  const posts = getAllPosts();

  const items = posts
    .map(
      (post) => `
    <item>
      <title>${post.title}</title>
      <link>${SITE_URL}/posts/${post.slug}</link>
      <description>${post.excerpt}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`
    )
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>My Blog</title>
    <link>${SITE_URL}</link>
    <description>RSS feed for My Blog</description>
    ${items}
  </channel>
</rss>`;

  const outputPath = path.join(process.cwd(), 'public', 'rss.xml');
  fs.writeFileSync(outputPath, rss);
}

generateRSS();