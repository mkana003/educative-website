export default function Loading() {
  return (
    <main className="container">
      <div className="loading-container">
        <div className="spinner"></div>
        <p style={{ color: 'var(--muted)' }}>Loading course details...</p>
      </div>
    </main>
  );
}
