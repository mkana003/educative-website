import Link from 'next/link';
import { getCourse } from '@/lib/api/courses';
import { Suspense } from 'react';

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let course;
  let error = null;
  
  try {
    course = await getCourse(id);
  } catch (e: any) {
    console.error('Failed to load course:', e);
    error = e?.response?.data?.message || e?.message || 'The requested course could not be loaded.';
  }

  if (error) {
    return (
      <main className="container max-w-3xl">
        <div className="card">
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>⚠️ Course not found</h2>
          <p style={{ color: 'var(--muted)' }}>{error}</p>
          <div className="mt-4">
            <Link className="btn btn-primary" href="/courses">← Back to courses</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container max-w-3xl">
      <div className="mb-8">
        <Link style={{ color: 'var(--primary)' }} className="text-sm mb-4 inline-block" href="/courses">← Back to courses</Link>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>{course.title}</h1>
            {course.author && <p className="text-sm" style={{ color: 'var(--muted)' }}>by {course.author}</p>}
          </div>
          <Link className="btn btn-accent" href={`/courses/${id}/edit`}>
            Edit Course
          </Link>
        </div>
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--foreground)' }}>Course Description</h2>
        <p className="mb-6" style={{ color: 'var(--muted)' }}>{course.description}</p>
        <div className="grid grid-sm-2" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
          {course.tags && (
            <div>
              <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Tags</h3>
              <div className="flex flex-wrap gap-2">
                {course.tags.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded" style={{ background: 'var(--border)', color: 'var(--foreground)' }}>{t}</span>
                ))}
              </div>
            </div>
          )}
          <div>
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Details</h3>
            <ul className="text-sm" style={{ color: 'var(--muted)' }}>
              {course.difficulty && <li>Difficulty: {course.difficulty}</li>}
              {course.duration && <li>Duration: {course.duration}</li>}
              {course.price != null && <li>Price: ${course.price}</li>}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
