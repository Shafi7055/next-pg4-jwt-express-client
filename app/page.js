import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <h1>Event Practice App</h1>
      <p>This page uses Next.js routing to show events from the API.</p>
      <Link href="/events">See events</Link>
      {' · '}
      <Link href="/auth">Sign in or create an account</Link>
    </main>
  );
}
