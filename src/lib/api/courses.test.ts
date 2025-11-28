import { describe, it, expect, beforeEach } from 'vitest';
import { getCourses, getCourse, createCourse, updateCourse, deleteCourse } from './courses';

describe('courses api (mock)', () => {
  it('gets all courses', async () => {
    const list = await getCourses();
    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThan(0);
  });

  it('gets a single course', async () => {
    const course = await getCourse('1');
    expect(course.title).toBeTruthy();
  });

  it('creates a new course', async () => {
    const created = await createCourse({
      title: 'Test Course',
      description: 'A valid description for course',
      author: 'Test Author',
      difficulty: 'Beginner',
      durationUnit: 'weeks',
      durationValue: 2,
      tags: ['Testing'],
      price: 10,
    } as any);
    expect(created.id).toBeDefined();
    expect(created.duration).toBe('2 weeks');
  });

  it('updates a course', async () => {
    // Get initial course for comparison
    const initial = await getCourse('2');
    const updated = await updateCourse('2', { title: 'Updated Title' } as any);
    expect(updated.title).toBe('Updated Title');
  });

  it('deletes a course', async () => {
    // Create a course to delete to avoid affecting other tests
    const toDelete = await createCourse({
      title: 'Delete Me',
      description: 'This will be deleted',
      author: 'Test',
      difficulty: 'Beginner',
      durationUnit: 'days',
      durationValue: 1,
      tags: [],
      price: 0,
    } as any);
    
    await deleteCourse(toDelete.id!);
    
    // Verify the course was deleted
    await expect(getCourse(toDelete.id!)).rejects.toThrow('Course not found');
  });
});
