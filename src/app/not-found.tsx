import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] px-6 text-center">
      <p className="text-label mb-5">404 // Exhibition Not Found</p>
      <h1 className="heading-display text-[clamp(2.6rem,7vw,5.5rem)] mb-6">
        Page not found<span className="text-[var(--color-accent)]">.</span>
      </h1>
      <p className="text-body mb-10 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/" className="magnetic-btn">
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
