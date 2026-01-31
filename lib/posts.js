import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');

export function getAllPosts() {
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '');

    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      ...data,
    };
  });

  return posts;
}

export function getPaginatedPosts(page = 1, limit = 10) {
  const allPosts = getAllPosts();
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    posts: allPosts.slice(start, end),
    totalPosts: allPosts.length,
  };
}
