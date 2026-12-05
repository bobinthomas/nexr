import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[80vh] max-w-page flex-col justify-center px-inset pt-[72px]">
      <p className="type-eyebrow text-nexr-muted">404</p>
      <h1 className="type-h1 mt-5">Page not found</h1>
      <p className="type-body-lg mt-6 max-w-[36rem] text-nexr-text-2">The page you were looking for does not exist or has moved.</p>
      <Link href="/" className="type-small mt-10 w-fit border-b border-nexr-accent-bright pb-1 uppercase tracking-[0.06em] text-nexr-text">
        Back to home
      </Link>
    </main>
  );
}
