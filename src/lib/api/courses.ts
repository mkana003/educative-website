/**
 * Course API Service Layer
 * 
 * Provides CRUD operations for courses with dual-mode support:
 * - Mock mode: In-memory data for development/testing
 * - API mode: Real HTTP requests to backend
 * 
 * Design Decisions:
 * 1. Dynamic client import: Prevents Vitest serialization errors
 * 2. Environment-based mode: Easy toggle between mock/real without code changes
 * 3. Single source of types: Course type shared between frontend/API
 * 
 * Technical Note: Avoid importing axios client at module top to prevent
 * non-serializable objects in Vitest worker threads. Use dynamic import.
 */

/**
 * Course data model
 * 
 * Optional fields support partial updates and flexible creation.
 * Duration is derived from durationValue + durationUnit for consistency.
 */
export type Course = {
  id?: string;
  title: string;
  description: string;
  author?: string;
  price?: number;
  tags?: string[];
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  duration?: string; // e.g. "4 weeks" (derived from durationValue + durationUnit)
  durationUnit?: 'days' | 'weeks' | 'months';
  durationValue?: number;
};

/**
 * Mock mode detection with SSR/CSR compatibility
 * Server-side: Use process.env directly
 * Client-side: Check globalThis for Vitest, fallback to process.env
 * Default: true (mock mode) for safety
 */
const USE_MOCK = typeof window === 'undefined' 
  ? process.env.NEXT_PUBLIC_USE_MOCK === 'true' 
  : (globalThis as any).NEXT_PUBLIC_USE_MOCK ?? (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_USE_MOCK === 'true' : true);

const mockCourses: Course[] = [
  { 
    id: '1', 
    title: 'Introduction to JavaScript', 
    description: 'Master the fundamentals of JavaScript programming from scratch. Learn variables, functions, objects, and modern ES6+ features.',
    author: 'Ada Lovelace', 
    price: 29.99,
    tags: ['Coding', 'Web Development', 'JavaScript'],
    difficulty: 'Beginner',
    duration: '6 weeks', durationUnit: 'weeks', durationValue: 6
  },
  { 
    id: '2', 
    title: 'React Fundamentals', 
    description: 'Build modern web applications with React. Understand components, state management, hooks, and best practices.',
    author: 'Grace Hopper', 
    price: 39.99,
    tags: ['Coding', 'Frontend', 'React'],
    difficulty: 'Intermediate',
    duration: '8 weeks', durationUnit: 'weeks', durationValue: 8
  },
  { 
    id: '3', 
    title: 'TypeScript Essentials', 
    description: 'Add type safety to your JavaScript projects. Learn TypeScript syntax, interfaces, generics, and advanced patterns.',
    author: 'Alan Turing', 
    price: 34.99,
    tags: ['Coding', 'TypeScript', 'Web Development'],
    difficulty: 'Intermediate',
    duration: '5 weeks', durationUnit: 'weeks', durationValue: 5
  },
  { 
    id: '4', 
    title: 'UX Design Principles', 
    description: 'Create intuitive and engaging user experiences. Learn design thinking, wireframing, prototyping, and user research.',
    author: 'Don Norman', 
    price: 44.99,
    tags: ['UX', 'Design', 'Product'],
    difficulty: 'Beginner',
    duration: '4 weeks', durationUnit: 'weeks', durationValue: 4
  },
  { 
    id: '5', 
    title: 'Advanced Node.js', 
    description: 'Master server-side JavaScript with Node.js. Build scalable APIs, work with databases, and deploy production apps.',
    author: 'Ryan Dahl', 
    price: 49.99,
    tags: ['Coding', 'Backend', 'Node.js'],
    difficulty: 'Advanced',
    duration: '10 weeks', durationUnit: 'weeks', durationValue: 10
  },
  { 
    id: '6', 
    title: 'Data Science Fundamentals', 
    description: 'Learn to analyze and visualize data using Python. Cover pandas, numpy, matplotlib, and basic machine learning.',
    author: 'Andrew Ng', 
    price: 54.99,
    tags: ['Data Science', 'Python', 'Machine Learning'],
    difficulty: 'Intermediate',
    duration: '12 weeks', durationUnit: 'weeks', durationValue: 12
  },
  { 
    id: '7', 
    title: 'Figma for Beginners', 
    description: 'Design beautiful interfaces with Figma. Learn components, auto-layout, prototyping, and collaboration features.',
    author: 'Sarah Drasner', 
    price: 24.99,
    tags: ['Design', 'UX', 'Figma'],
    difficulty: 'Beginner',
    duration: '3 weeks', durationUnit: 'weeks', durationValue: 3
  },
  { 
    id: '8', 
    title: 'System Design Interview Prep', 
    description: 'Ace your system design interviews. Learn to design scalable systems, databases, caching, and microservices.',
    author: 'Martin Fowler', 
    price: 59.99,
    tags: ['Coding', 'System Design', 'Career'],
    difficulty: 'Advanced',
    duration: '6 weeks', durationUnit: 'weeks', durationValue: 6
  },
];

/**
 * Fetch all courses
 * @returns Promise resolving to array of courses
 * @throws Network errors from axios client
 */
export async function getCourses(): Promise<Course[]> {
  if (USE_MOCK) return Promise.resolve(mockCourses);
  const { default: client } = await import('./client');
  const { data } = await client.get('/courses');
  return data;
}

/**
 * Fetch a single course by ID
 * @param id - Course identifier
 * @returns Promise resolving to course details
 * @throws Error if course not found or network error
 */
export async function getCourse(id: string): Promise<Course> {
  if (USE_MOCK) {
    const found = mockCourses.find((c) => c.id === id);
    if (!found) throw new Error('Course not found');
    return Promise.resolve(found);
  }
  const { default: client } = await import('./client');
  const { data } = await client.get(`/courses/${id}`);
  return data;
}

export async function createCourse(payload: Course): Promise<Course> {
  if (USE_MOCK) {
    const id = String(Date.now());
    const duration = payload.duration || (payload.durationValue && payload.durationUnit ? `${payload.durationValue} ${payload.durationUnit}` : undefined);
    const created = { ...payload, id, duration } as Course;
    mockCourses.push(created);
    return Promise.resolve(created);
  }
  const { default: client } = await import('./client');
  const { data } = await client.post('/courses', payload);
  return data;
}

export async function updateCourse(id: string, payload: Course): Promise<Course> {
  if (USE_MOCK) {
    const idx = mockCourses.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error('Course not found');
    mockCourses[idx] = { ...mockCourses[idx], ...payload, id };
    return Promise.resolve(mockCourses[idx]);
  }
  const { default: client } = await import('./client');
  const { data } = await client.put(`/courses/${id}`, payload);
  return data;
}

export async function deleteCourse(id: string): Promise<void> {
  if (USE_MOCK) {
    const idx = mockCourses.findIndex((c) => c.id === id);
    if (idx !== -1) mockCourses.splice(idx, 1);
    return Promise.resolve();
  }
  const { default: client } = await import('./client');
  await client.delete(`/courses/${id}`);
}
