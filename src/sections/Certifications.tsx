import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import CourseCard from '@/components/CourseCard';
import { programs } from '@/data/training';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Certifications() {
  const ref = useScrollReveal<HTMLElement>();

  const courses = programs.filter((item) => item.kind === 'course');
  const [activeIndex, setActiveIndex] = useState(0);

  const currentCourse = courses[activeIndex];
  const totalCourses = courses.length;

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? totalCourses - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === totalCourses - 1 ? 0 : current + 1
    );
  };

  if (totalCourses === 0) return null;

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

        <div className="mt-10">
          {/* Carousel */}
          <div aria-live="polite" aria-atomic="true">
            <CourseCard
              key={currentCourse.title}
              course={currentCourse}
            />
          </div>

          {/* Carousel controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            {/* Previous / Next buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous course"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-card text-content transition-all duration-200 hover:border-accent-border hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next course"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-card text-content transition-all duration-200 hover:border-accent-border hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Slide indicator */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>

              <div className="h-1 w-16 overflow-hidden rounded-full bg-border sm:w-24">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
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

          {/* Course navigation */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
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
                    : 'w-3 bg-border hover:bg-accent/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
