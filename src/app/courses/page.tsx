'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { getCourses, type Course } from '@/lib/api/courses';
import { useToast } from '@/components/ToastProvider';
import { useSearchParams, useRouter } from 'next/navigation';
import CourseCard from '@/components/CourseCard';

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const toast = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Load courses on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await getCourses();
        if (active) {
          setCourses(data);
          setLoading(false);
        }
      } catch (e: any) {
        if (active) {
          console.error('Failed to load courses:', e);
          toast.show(
            e?.response?.data?.message || e?.message || 'Failed to load courses. Please try again.',
            'error'
          );
          setLoading(false);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [toast]);

  // Initialize filters from query params
  useEffect(() => {
    const q = searchParams.get('q') || '';
    const diff = searchParams.get('difficulty') || '';
    const tag = searchParams.get('tag') || '';
    setSearch(q);
    setSelectedDifficulty(diff);
    setSelectedTag(tag);
  }, [searchParams]);

  // Persist filters to query params
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (selectedDifficulty) params.set('difficulty', selectedDifficulty);
    if (selectedTag) params.set('tag', selectedTag);
    const qs = params.toString();
    router.replace(`/courses${qs ? `?${qs}` : ''}`);
  }, [search, selectedDifficulty, selectedTag, router]);

  // Extract unique tags and difficulties
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    courses.forEach(c => c.tags?.forEach(t => tags.add(t)));
    return Array.from(tags).sort();
  }, [courses]);

  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  // Filter courses
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = 
        !search ||
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.author?.toLowerCase().includes(search.toLowerCase());
      
      const matchesDifficulty = 
        !selectedDifficulty || 
        course.difficulty === selectedDifficulty;
      
      const matchesTag = 
        !selectedTag || 
        course.tags?.includes(selectedTag);
      
      return matchesSearch && matchesDifficulty && matchesTag;
    });
  }, [courses, search, selectedDifficulty, selectedTag]);

  if (loading) {
    return (
      <main className="container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p style={{ color: 'var(--muted)' }}>Loading courses...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--foreground)' }}>All Courses</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
            {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} available
          </p>
        </div>
        <Link className="btn btn-success" href="/courses/new">
          + New Course
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <input
          type="text"
          placeholder="Search by course title or teacher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
          style={{ 
            borderColor: 'var(--border)', 
            background: 'var(--background)', 
            color: 'var(--foreground)' 
          }}
        />

        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Filters:</span>
          
          {/* Difficulty pills */}
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(selectedDifficulty === diff ? '' : diff)}
              className={`px-3 py-1 text-sm rounded-full transition-all ${
                selectedDifficulty === diff 
                  ? 'font-semibold' 
                  : 'font-normal'
              }`}
              style={{
                background: selectedDifficulty === diff ? 'var(--primary)' : 'var(--border)',
                color: selectedDifficulty === diff ? 'white' : 'var(--foreground)',
              }}
            >
              {diff}
            </button>
          ))}

          <span style={{ color: 'var(--border)' }}>|</span>

          {/* Tag pills */}
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
              className={`px-3 py-1 text-sm rounded-full transition-all ${
                selectedTag === tag 
                  ? 'font-semibold' 
                  : 'font-normal'
              }`}
              style={{
                background: selectedTag === tag ? 'var(--accent)' : 'var(--border)',
                color: selectedTag === tag ? 'white' : 'var(--foreground)',
              }}
            >
              {tag}
            </button>
          ))}

          {(selectedDifficulty || selectedTag || search) && (
            <button
              onClick={() => {
                setSelectedDifficulty('');
                setSelectedTag('');
                setSearch('');
              }}
              className="text-sm underline ml-2"
              style={{ color: 'var(--primary)' }}
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-sm-2">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((c) => (
            <CourseCard key={c.id ?? c.title} course={c} />
          ))
        ) : (
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--foreground)' }}>No courses found</h3>
            <p style={{ color: 'var(--muted)' }}>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg" style={{ color: 'var(--muted)' }}>
            No courses found matching your criteria.
          </p>
        </div>
      )}
    </main>
  );
}
