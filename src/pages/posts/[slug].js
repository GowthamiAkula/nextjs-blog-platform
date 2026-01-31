import { getAllPosts } from '../../../lib/posts';
import { getReadingTime } from '../../../lib/readingTime';
import { MDXRemote } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import Head from 'next/head';
import Image from 'next/image';

const components = {
  pre: (props) => <pre data-testid="code-block" {...props} />,
  img: (props) => (
    <Image
      {...props}
      alt={props.alt || ''}
      width={600}
      height={400}
      data-testid="optimized-image"
    />
  ),
};


export default function PostPage({ source, frontMatter, readingTime }) {
  return (
    <article data-testid="blog-post">
      <Head>
  <title>{frontMatter.title}</title>

  {/* Basic SEO */}
  <meta name="description" content={frontMatter.excerpt} />

  {/* Open Graph */}
  <meta property="og:title" content={frontMatter.title} />
  <meta property="og:description" content={frontMatter.excerpt} />
  <meta property="og:type" content="article" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={frontMatter.title} />
  <meta name="twitter:description" content={frontMatter.excerpt} />
</Head>


      <h1 data-testid="post-title">{frontMatter.title}</h1>
      <p data-testid="reading-time">{readingTime}</p>

      <div data-testid="post-content">
        <MDXRemote {...source} components={components} />

      </div>
    </article>
  );
}

export async function getStaticPaths() {
  const posts = getAllPosts();

  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}


export async function getStaticProps({ params }) {
  const posts = getAllPosts();
  const post = posts.find((p) => p.slug === params.slug);

  const mdxSource = await serialize(post.content);

  return {
    props: {
      source: mdxSource,
      frontMatter: {
        title: post.title,
        excerpt: post.excerpt,
      },
      readingTime: getReadingTime(post.content),
    },
  };
}
