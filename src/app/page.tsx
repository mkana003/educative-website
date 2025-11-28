export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center" style={{ background: 'var(--background)' }}>
      <div className="text-center max-w-2xl px-6">
        <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>Welcome to Educative</h1>
        <p className="text-lg mb-8" style={{ color: 'var(--muted)' }}>Explore our collection of courses and start learning today.</p>
        <a href="/courses" className="btn btn-primary text-base px-8 py-3">
          Browse Courses →
        </a>
      </div>
    </main>
  );
}
