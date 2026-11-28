"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-page py-24 md:py-40">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-6 max-w-3xl font-serif text-title font-normal text-balance">
        This page failed to load.
      </h1>
      <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
        Please try again. If the problem continues, come back a little later.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-10 bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
      >
        Try again
      </button>
    </div>
  );
}
