import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="container text-center">
        <span className="font-accent text-copper text-sm tracking-[0.12em] uppercase">
          404
        </span>
        <h1 className="mt-4 mb-6">
          Page Not <em>Found</em>
        </h1>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
