import Link from 'next/link';
import { getPaginatedPosts } from '../../../lib/posts';

const POSTS_PER_PAGE = 10;

export default function BlogPage({ posts, currentPage, totalPages }) {
  return (
    <main>
      <h1>Blog</h1>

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

      {totalPages > 1 && (
        <nav data-testid="pagination">
          {currentPage > 1 && (
            <Link
              href={`/blog/${currentPage - 1}`}
              data-testid="pagination-prev"
            >
              Previous
            </Link>
          )}

          {currentPage < totalPages && (
            <Link
              href={`/blog/${currentPage + 1}`}
              data-testid="pagination-next"
            >
              Next
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}

export async function getStaticPaths() {
  // Temporary: generate at least page 2
  return {
    paths: [{ params: { page: '2' } }],
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const currentPage = parseInt(params.page, 10);

  const { posts, totalPosts } = getPaginatedPosts(
    currentPage,
    POSTS_PER_PAGE
  );

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  return {
    props: {
      posts,
      currentPage,
      totalPages,
    },
  };
}
