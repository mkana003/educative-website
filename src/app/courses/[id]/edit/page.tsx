"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import CourseForm from '@/components/CourseForm';
import { getCourse, updateCourse } from '@/lib/api/courses';
import { useRouter, useParams } from 'next/navigation';

export default function EditCoursePage() {
  const router = useRouter();
  const params = useParams();
  const id = String(params.id);
  const [initial, setInitial] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const course = await getCourse(id);
        setInitial(course);
        setLoading(false);
      } catch (e) {
        console.error('Failed to load course:', e);
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <main className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p style={{ color: 'var(--muted)' }}>Loading course...</p>
        </div>
      </main>
    );
  }

  if (!initial) {
    return (
      <main className="container">
        <div className="card">
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>Course not found</h2>
          <p style={{ color: 'var(--muted)' }}>Unable to load the course.</p>
          <Link className="btn btn-primary mt-4" href="/courses">Back to courses</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--foreground)' }}>Edit Course</h1>
        <Link className="text-blue-700" href={`/courses/${id}`}>Cancel</Link>
      </div>
      <CourseForm
        initial={initial}
        onSubmit={async (values) => {
          setSaving(true);
          await updateCourse(id, values);
          setSaving(false);
          router.push(`/courses/${id}`);
        }}
        submitting={saving}
      />
    </main>
  );
}
