import { describe, it, expect } from 'vitest';
import { courseSchema } from './course';

describe('course validation', () => {
  it('accepts valid input', () => {
    const result = courseSchema.safeParse({
      title: 'Good Title',
      description: 'This is a valid description with more than 10 chars',
      author: 'Jane Doe',
      difficulty: 'Beginner',
      durationUnit: 'weeks',
      durationValue: 3,
      price: 0,
      tags: ['Coding']
    });
    expect(result.success).toBe(true);
  });

  it('rejects short title', () => {
    const result = courseSchema.safeParse({
      title: 'Hi',
      description: 'Valid description text',
      author: 'Jane',
      difficulty: 'Beginner',
      durationUnit: 'weeks',
      durationValue: 1,
    } as any);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('Title');
    }
  });
});
