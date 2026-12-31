import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import CourseCard from '@/components/CourseCard';
import { programs } from '@/data/training';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Certifications() {
  const ref = useScrollReveal<HTMLElement>();

  const courses = programs.filter((item) => item.kind === 'course');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalCourses = courses.length;

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % totalCourses);
  };

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? totalCourses - 1 : current - 1
    );
  };

  // Automatic carousel movement
  useEffect(() => {
    if (totalCourses <= 1 || isPaused) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalCourses);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused, totalCourses]);

  // Respect reduced-motion preferences
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    if (mediaQuery.matches) {
      setIsPaused(true);
    }

    const handleChange = (event: MediaQueryListEvent) => {
      setIsPaused(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  if (totalCourses === 0) return null;

  const nextIndex = (activeIndex + 1) % totalCourses;
  const secondNextIndex = (activeIndex + 2) % totalCourses;

  return (
    <section
      id="certifications"
      ref={ref}
      className="py-20 bg-surface-alt"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Certifications & Courses"
          subtitle="Specialized courses and global programs deepening my expertise in data fields."
        />

        <div
          className="mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setIsPaused(false);
            }
          }}
        >
          {/* Stacked cards */}
          <div className="course-stack relative mx-auto w-full max-w-5xl">
            {/* Back card 2 */}
            {totalCourses > 2 && (
              <div
                aria-hidden="true"
                className="course-stack-layer course-stack-layer-back"
              >
                <div className="h-full rounded-2xl border border-border bg-surface-card shadow-md" />
              </div>
            )}

            {/* Back card 1 */}
            {totalCourses > 1 && (
              <div
                aria-hidden="true"
                className="course-stack-layer course-stack-layer-middle"
              >
                <div className="h-full rounded-2xl border border-border bg-surface-card shadow-lg" />
              </div>
            )}

            {/* Active card */}
            <div
              key={courses[activeIndex].title}
              className="relative z-10 course-stack-active"
            >
              <CourseCard course={courses[activeIndex]} />
            </div>
          </div>

          {/* Navigation */}
          <div className="mx-auto mt-9 flex max-w-5xl items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous course"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-card text-content shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-accent-border hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next course"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-card text-content shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-accent-border hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>

              <div className="h-1 w-16 overflow-hidden rounded-full bg-border sm:w-24">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500"
                  style={{
                    width: `${((activeIndex + 1) / totalCourses) * 100}%`,
                  }}
                />
              </div>

              <span className="font-mono text-sm text-content-muted tabular-nums">
                {String(totalCourses).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Direct navigation indicators */}
          <div className="mt-6 flex justify-center gap-2">
            {courses.map((course, index) => (
              <button
                key={course.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to ${course.title}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'w-8 bg-accent'
                    : 'w-2 bg-border hover:bg-accent/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
