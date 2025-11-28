import { z } from 'zod';

export const courseSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  author: z.string().min(2, 'Author must be at least 2 characters'),
  price: z.number().min(0, 'Price must be 0 or greater').optional(),
  tags: z.array(z.string()).optional(),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  durationUnit: z.enum(['days', 'weeks', 'months']),
  durationValue: z.number().int().min(1, 'Duration must be at least 1'),
});

export type CourseInput = z.infer<typeof courseSchema>;
