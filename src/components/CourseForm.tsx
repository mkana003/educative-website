"use client";

import { useState } from 'react';
import type { Course } from '@/lib/api/courses';
import { courseSchema } from '@/lib/validation/course';
import { useToast } from './ToastProvider';

/**
 * Course Form Component
 * 
 * Reusable form for creating and editing courses.
 * 
 * Design Decisions:
 * 1. Controlled components: React state as source of truth
 * 2. Zod validation: Runtime type safety with clear error messages
 * 3. Pill UI for categories: Better UX than dropdowns
 * 4. Toast feedback: Non-blocking validation errors
 * 
 * @param initial - Pre-filled values for edit mode (undefined for create)
 * @param onSubmit - Async callback with validated course data
 * @param submitting - Loading state for submit button
 * 
 * Features:
 * - Client-side validation before submit
 * - Visual feedback for required fields
 * - Animated submit button during save
 * - Accessible form controls
 */
export default function CourseForm({
  initial,
  onSubmit,
  submitting,
}: {
  initial?: Course;
  onSubmit: (values: Course) => Promise<void> | void;
  submitting?: boolean;
}) {
  const toast = useToast?.() as any;
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "");
  const [price, setPrice] = useState(initial?.price ?? 0);
  const [tags, setTags] = useState<string[]>(initial?.tags ?? []);
  const [difficulty, setDifficulty] = useState<string>(initial?.difficulty ?? "");
  const [durationUnit, setDurationUnit] = useState<'days'|'weeks'|'months'>(initial?.durationUnit ?? 'weeks');
  const [durationValue, setDurationValue] = useState<number>(initial?.durationValue ?? 1);

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const payload = { 
          title, 
          description, 
          author, 
          price, 
          tags, 
          difficulty: difficulty as any, 
          durationUnit,
          durationValue,
        };
        const parsed = courseSchema.safeParse(payload);
        if (!parsed.success) {
          const msg = parsed.error.issues[0]?.message || 'Invalid input';
          if (toast) toast.show(msg, 'error');
          return;
        }
        await onSubmit(parsed.data as any);
      }}
    >
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Title *</span>
        <input
          style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Description *</span>
        <textarea
          style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          className="border rounded-lg px-4 py-3 min-h-32 focus:outline-none focus:ring-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Author</span>
        <input
          style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Price</span>
        <input
          type="number"
          min={0}
          step="0.01"
          style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Tags (comma separated)</span>
        <input
          style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2"
          placeholder="e.g. Coding, Web Development"
          value={tags.join(', ')}
          onChange={(e) => setTags(e.target.value.split(',').map(t => t.trim()).filter(Boolean))}
        />
      </label>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Difficulty *</span>
        <div className="flex gap-2">
          {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficulty(level)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                difficulty === level ? 'ring-2' : ''
              }`}
              style={{
                background: difficulty === level ? 'var(--primary)' : 'var(--border)',
                color: difficulty === level ? 'white' : 'var(--foreground)',
              }}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Duration *</span>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 w-28"
            value={durationValue}
            onChange={(e) => setDurationValue(Number(e.target.value) || 1)}
          />
          {(['days','weeks','months'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setDurationUnit(u)}
              className={`px-3 py-2 rounded-lg ${durationUnit === u ? 'ring-2' : ''}`}
              style={{
                background: durationUnit === u ? 'var(--primary)' : 'var(--border)',
                color: durationUnit === u ? 'white' : 'var(--foreground)',
              }}
            >
              {u}
            </button>
          ))}
        </div>
      </div>
      <button 
        type="submit" 
        disabled={submitting} 
        className="btn btn-primary relative overflow-hidden"
        style={{
          background: submitting ? 'var(--success)' : 'var(--primary)',
        }}
      >
        {submitting ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">⚙️</span>
            Saving Course...
          </span>
        ) : (
          'Save Course'
        )}
      </button>
    </form>
  );
}
