"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container">
      <div className="card">
        <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>Something went wrong</h1>
        <p className="mb-4" style={{ color: 'var(--muted)' }}>{error.message}</p>
        <button className="btn btn-primary" onClick={reset}>Try again</button>
      </div>
    </main>
  );
}
