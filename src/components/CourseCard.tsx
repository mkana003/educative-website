import Link from 'next/link';
import type { Course } from '@/lib/api/courses';

const difficultyColors = {
  Beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  Advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xl font-bold flex-1" style={{ color: 'var(--foreground)' }}>{course.title}</h3>
        {course.difficulty && (
          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${difficultyColors[course.difficulty]}`}>
            {course.difficulty}
          </span>
        )}
      </div>
      
      {course.author && (
        <p className="text-sm font-medium" style={{ color: 'var(--muted)' }}>
          by {course.author}
        </p>
      )}
      
      <p className="text-sm line-clamp-2" style={{ color: 'var(--muted)' }}>
        {course.description}
      </p>
      
      {course.tags && course.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {course.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-xs px-2 py-1 rounded"
              style={{ background: 'var(--border)', color: 'var(--foreground)' }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      
      <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--muted)' }}>
          {course.duration && (
            <span className="flex items-center gap-1">
              <span>⏱️</span>
              {course.duration}
            </span>
          )}
          {course.price != null && (
            <span className="font-bold" style={{ color: 'var(--primary)' }}>
              ${course.price}
            </span>
          )}
        </div>
        
        <div className="flex gap-2">
          {course.id && (
            <Link className="btn btn-primary text-xs px-3 py-1" href={`/courses/${course.id}`}>
              View
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
