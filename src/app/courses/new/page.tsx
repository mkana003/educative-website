"use client";

import { useState } from 'react';
import Link from 'next/link';
import CourseForm from '@/components/CourseForm';
import { createCourse } from '@/lib/api/courses';
import { useToast } from '@/components/ToastProvider';
import { useRouter } from 'next/navigation';

export default function NewCoursePage() {
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const router = useRouter();
  const toast = useToast();

  return (
    <>
      <main className="container max-w-3xl">
        <div className="mb-8">
          <Link 
            style={{ color: 'var(--primary)' }} 
            className="text-sm mb-4 inline-block hover:underline" 
            href="/courses"
          >
            ← Back to courses
          </Link>
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>Create New Course</h1>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Fill in the details to create a new course</p>
          </div>
        </div>
        
        <div className="card">
          <CourseForm
            onSubmit={async (values) => {
              setSaving(true);
              try {
                await new Promise(resolve => setTimeout(resolve, 800));
                const created = await createCourse(values);
                setSaving(false);
                setShowSuccess(true);
                toast.show('Course created successfully! 🎉', 'success');
                setTimeout(() => {
                  router.push(`/courses`);
                }, 1200);
              } catch (e: any) {
                setSaving(false);
                console.error('Failed to create course:', e);
                toast.show(
                  e?.response?.data?.message || e?.message || 'Failed to create course. Please try again.',
                  'error'
                );
              }
            }}
            submitting={saving}
          />
        </div>
      </main>

      {/* Success Modal */}
      {showSuccess && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(4px)' }}
        >
          <div 
            className="rounded-2xl p-8 text-center animate-scale-in shadow-2xl"
            style={{ background: 'var(--background)', maxWidth: '400px' }}
          >
            <div className="text-6xl mb-4 animate-bounce">✅</div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--foreground)' }}>
              Course Created!
            </h2>
            <p style={{ color: 'var(--muted)' }}>
              Redirecting to courses...
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
