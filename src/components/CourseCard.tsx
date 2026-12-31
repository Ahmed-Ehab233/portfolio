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

  // BASE_URL keeps public assets working on GitHub Pages as well.
  const imageSrc = course.certificateImage
    ? `${import.meta.env.BASE_URL}${course.certificateImage}`
    : undefined;

  return (
    <article
      className="grid min-h-[440px] grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface-card shadow-sm transition-colors duration-300 hover:border-accent-border md:grid-cols-[0.95fr_1.05fr]"
      aria-label={`${course.title} — ${isOngoing ? 'In Progress' : 'Completed'}`}
    >
      {/* Certificate / Course visual */}
      <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden border-b border-border bg-surface-alt p-5 md:min-h-full md:border-b-0 md:border-r">
        {imageSrc ? (
          <div className="flex h-full w-full items-center justify-center">
            <img
              src={imageSrc}
              alt={`${course.title} certificate`}
              className="max-h-[360px] w-full rounded-lg object-contain shadow-lg"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="relative flex h-full min-h-[240px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-accent-border bg-surface-card p-6 text-center">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-border bg-accent/10 text-accent">
              <GraduationCap size={32} strokeWidth={1.6} />
            </div>

            <span className="relative mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Learning in progress
            </span>

            <h3 className="relative max-w-xs text-lg font-bold text-content">
              {course.title}
            </h3>

            <p className="relative mt-2 font-mono text-xs text-content-subtle">
              {course.organization}
            </p>

            <div className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 font-mono text-xs text-amber-600 dark:text-amber-400">
              <Clock3 size={13} />
              Currently learning
            </div>
          </div>
        )}
      </div>

      {/* Course details */}
      <div className="flex flex-col p-5 sm:p-7 lg:p-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-medium ${
              isOngoing
                ? 'border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                : 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {isOngoing ? <Clock3 size={13} /> : <BadgeCheck size={13} />}
            {isOngoing ? 'In Progress' : 'Completed'}
          </span>

          <span className="font-mono text-xs text-content-muted">
            {course.period}
          </span>
        </div>

        <div>
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-accent">
            {course.organization}
          </p>

          <h3 className="text-2xl font-bold leading-tight tracking-tight text-content sm:text-3xl">
            {course.title}
          </h3>
        </div>

        <p className="mt-5 text-sm leading-7 text-content-muted">
          {course.description}
        </p>

        {course.topics && course.topics.length > 0 && (
          <div className="mt-6">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-content-subtle">
              Key Topics
            </p>

            <div className="flex flex-wrap gap-2">
              {course.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-border bg-surface-alt px-2.5 py-1.5 font-mono text-[11px] text-content-muted transition-colors hover:border-accent-border hover:text-accent"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-5 mt-7">
          <span className="font-mono text-xs text-content-subtle">
            {isOngoing ? 'Currently learning' : 'Course completed'}
          </span>

          {course.certificateUrl && !isOngoing && (
            <a
              href={course.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <ExternalLink size={14} />
              View LinkedIn Post
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
