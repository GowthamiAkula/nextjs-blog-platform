import Link from 'next/link';

export default function Custom404() {
  return (
    <main style={{ padding: '40px', textAlign: 'center' }}>
      <h1>404 – Page Not Found</h1>

      <p data-testid="not-found-message">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link href="/">
        Go back to Home
      </Link>
    </main>
  );
}
