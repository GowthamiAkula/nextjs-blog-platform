import Link from 'next/link';
import Head from 'next/head';
import { getAllPosts } from '../../lib/posts';

export default function Home({ posts }) {
  return (
    <>
      <Head>
        <title>My Blog</title>
        <meta
          name="description"
          content="A high-performance Next.js blog built with MDX and static site generation."
        />

        <meta property="og:title" content="My Blog" />
        <meta
          property="og:description"
          content="A high-performance Next.js blog built with MDX and static site generation."
        />
      </Head>

      <main>
        <h1>My Blog</h1>

        <div data-testid="post-list">
          {posts.map((post) => (
            <div key={post.slug} data-testid={`post-card-${post.slug}`}>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>

              <Link
                href={`/posts/${post.slug}`}
                data-testid={`read-more-${post.slug}`}
              >
                Read more
              </Link>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();

  return {
    props: {
      posts,
    },
  };
}
