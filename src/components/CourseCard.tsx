import {
  ExternalLink,
  BadgeCheck,
  Clock3,
  GraduationCap,
} from 'lucide-react';

import type { Program } from '@/data/training';

interface CourseCardProps {
  course: Program;
}

export default function CourseCard({ course }: CourseCardProps) {
  const isOngoing = course.status === 'Ongoing';

  return (
    <div className="flex h-full flex-col justify-center py-2">
      {/* Status and period */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-medium ${
            isOngoing
              ? 'border-amber-500/20 bg-amber-500/10 text-amber-500'
              : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-500'
          }`}
        >
          {isOngoing ? <Clock3 size={14} /> : <BadgeCheck size={14} />}
          {isOngoing ? 'In Progress' : 'Completed'}
        </span>

        {course.period && (
          <span className="font-mono text-xs text-content-muted">
            {course.period}
          </span>
        )}
      </div>

      {/* Organization */}
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
        {course.organization}
      </p>

      {/* Title */}
      <h3 className="mb-5 text-2xl font-bold leading-tight tracking-tight text-content sm:text-3xl lg:text-4xl">
        {course.title}
      </h3>

      {/* Description */}
      <p className="max-w-2xl text-sm leading-7 text-content-subtle sm:text-base sm:leading-8">
        {course.description}
      </p>

      {/* Topics */}
      {course.topics && course.topics.length > 0 && (
        <div className="mt-7">
          <div className="mb-3 flex items-center gap-2">
            <GraduationCap size={15} className="text-accent" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-content-muted">
              Key Topics
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {course.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-border bg-surface-card px-3 py-1.5 font-mono text-[11px] text-content-subtle transition-colors duration-200 hover:border-accent-border hover:text-accent sm:text-xs"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
        <span className="font-mono text-xs text-content-muted">
          {isOngoing ? 'Currently learning' : 'Course completed'}
        </span>

        {course.certificateUrl ? (
          <a
            href={course.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <ExternalLink size={14} />
            View LinkedIn Post
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 font-mono text-xs text-content-muted">
            <Clock3 size={14} />
            No certificate yet
          </span>
        )}
      </div>
    </div>
  );
}
