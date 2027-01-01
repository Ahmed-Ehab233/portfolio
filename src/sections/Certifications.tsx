import { useEffect, useState } from 'react';

import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Clock3,
  Award,
} from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import CourseCard from '@/components/CourseCard';
import { programs } from '@/data/training';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Certifications() {
  const ref = useScrollReveal<HTMLElement>();

  const courses = programs.filter((item) => item.kind === 'course');

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeCourse = courses[activeIndex];

  // Autoplay
  useEffect(() => {
    if (isPaused || courses.length <= 1) return;

    // Respect the user's reduced-motion preference.
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % courses.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused, courses.length]);

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % courses.length);
  };

  const goToPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + courses.length) % courses.length
    );
  };

  const selectCourse = (index: number) => {
    setActiveIndex(index);
  };

  // Show the active certificate and two cards behind it.
  const stackedCourses = [0, 1, 2]
    .map((offset) => ({
      course: courses[(activeIndex + offset) % courses.length],
      offset,
      index: (activeIndex + offset) % courses.length,
    }))
    .filter((item) => item.course);

  return (
    <section
      id="certifications"
      ref={ref}
      className="overflow-hidden bg-surface-alt py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Certifications & Courses"
          subtitle="Specialized courses and global programs deepening my expertise in data fields."
        />

        <div
          className="mt-12 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node | null
              )
            ) {
              setIsPaused(false);
            }
          }}
        >
          {/* Left: Stacked Certificate Cards */}
          <div className="flex min-w-0 flex-col items-center">
            <div className="relative w-full max-w-[480px]">
              <div className="relative aspect-[1.35/1] w-full">
                {stackedCourses.map(({ course, offset, index }) => {
                  const isActive = offset === 0;

                  return (
                    <button
                      key={course.title}
                      type="button"
                      onClick={() => selectCourse(index)}
                      aria-label={`View ${course.title}`}
                      aria-pressed={isActive}
                      tabIndex={isActive ? 0 : -1}
                      className={`absolute inset-0 overflow-hidden rounded-xl border bg-surface-card shadow-2xl transition-all duration-700 ease-in-out ${
                        isActive
                          ? 'border-accent/70 shadow-accent/10'
                          : 'border-border'
                      }`}
                      style={{
                        transform: `translate(${offset * 17}px, ${
                          offset * 14
                        }px) rotate(${offset * 2.2}deg) scale(${
                          1 - offset * 0.035
                        })`,
                        zIndex: 10 - offset,
                        opacity: 1 - offset * 0.08,
                        transformOrigin: 'center center',
                      }}
                    >
                      {course.certificateImage ? (
                        <div className="h-full w-full overflow-hidden">
                          <img
                            src={course.certificateImage}
                            alt={`${course.title} certificate`}
                            className="block h-full w-full object-cover"
                            draggable={false}
                          />
                        </div>
                      ) : (
                        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 text-center">
                          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
                          <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

                          <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                            {course.status === 'Ongoing' ? (
                              <Clock3 size={30} />
                            ) : (
                              <Award size={30} />
                            )}
                          </div>

                          <span className="relative mb-3 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                            In Progress
                          </span>

                          <h3 className="relative max-w-[85%] text-lg font-bold text-white sm:text-xl">
                            {course.title}
                          </h3>

                          <p className="relative mt-2 font-mono text-xs text-slate-400">
                            {course.organization}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card Navigation */}
            <div className="mt-10 flex w-full max-w-[480px] items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous course"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-card text-content transition-all duration-200 hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next course"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-card text-content transition-all duration-200 hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight size={22} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPaused((paused) => !paused)}
                  aria-label={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
                  className="ml-2 flex h-10 w-10 items-center justify-center rounded-full text-content-muted transition-colors hover:bg-surface-card hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {isPaused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              </div>

              {/* Progress */}
              <div className="flex min-w-0 items-center gap-3 font-mono text-xs">
                <span className="font-bold text-accent">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>

                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-border sm:w-24">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-500"
                    style={{
                      width: `${
                        ((activeIndex + 1) / courses.length) * 100
                      }%`,
                    }}
                  />
                </div>

                <span className="text-content-muted">
                  {String(courses.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

         {/* Right: Course Details with reserved space */}
          <div className="course-details-reserved">
          
            {/* Hidden copies used only to reserve the maximum required height */}
            {courses.map((course) => (
              <div
                key={`measure-${course.title}`}
                className="course-details-measure"
                aria-hidden="true"
              >
                <CourseCard course={course} />
              </div>
            ))}
          
            {/* Visible active course */}
            <div
              key={activeCourse.title}
              className="course-details-visible animate-[fadeIn_500ms_ease-out]"
            >
              <CourseCard course={activeCourse} />
            </div>
          
          </div>
        </div>
      </div>
    </section>
  );
}
