"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body>
        <main className="container">
          <div className="card">
            <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>Unexpected error</h1>
            <p className="mb-4" style={{ color: 'var(--muted)' }}>{error.message}</p>
            <button className="btn btn-primary" onClick={reset}>Reload</button>
          </div>
        </main>
      </body>
    </html>
  );
}
