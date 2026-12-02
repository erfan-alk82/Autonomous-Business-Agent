"use client";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-4xl">Something went wrong.</h1>
      <p className="max-w-md text-muted">
        The page failed to load. Try again, and if it keeps happening, please
        open an issue on GitHub.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full border border-ink px-5 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Try again
      </button>
    </main>
  );
}
