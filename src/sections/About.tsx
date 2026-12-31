
import { useEffect, useRef, useState } from 'react';
import { Terminal, Minus, Square, X } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { personal } from '@/data/personal';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const terminalRef = useRef<HTMLDivElement>(null);

  const fullText = personal.about.join('\n\n');

  const [started, setStarted] = useState(false);
  const [typedText, setTypedText] = useState('');

  // Start typing when the terminal enters the viewport
  useEffect(() => {
    const terminal = terminalRef.current;
    if (!terminal) return;

    if (!('IntersectionObserver' in window)) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(terminal);

    return () => observer.disconnect();
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (!started) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
      setTypedText(fullText);
      return;
    }

    let index = 0;

    const interval = window.setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));

      if (index >= fullText.length) {
        window.clearInterval(interval);
      }
    }, 12);

    return () => window.clearInterval(interval);
  }, [started, fullText]);

  const isTyping = typedText.length < fullText.length;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-surface"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading title="About Me" />

        <div
          ref={terminalRef}
          data-reveal
          className="about-terminal mt-8 sm:mt-10"
        >
          {/* Terminal title bar */}
          <div className="about-terminal-header">

            <div className="flex items-center gap-2">
              <Terminal size={17} className="text-accent" />

              <span className="font-code text-sm font-semibold">
                ahmed@portfolio
              </span>
            </div>

            <div className="flex items-center gap-2 text-content-subtle">
              <Minus size={15} />
              <Square size={13} />
              <X size={15} />
            </div>

          </div>

          {/* Terminal content */}
          <div className="about-terminal-body">

            {/* Command line */}
            <div className="flex flex-wrap items-center gap-2 mb-6 font-code text-xs sm:text-sm">

              <span className="text-emerald-400 font-semibold">
                ahmed@portfolio
              </span>

              <span className="text-content-subtle">~</span>

              <span className="text-accent font-bold">$</span>

              <span className="text-slate-200 font-semibold">
                run about.txt
              </span>

            </div>

            {/* Full text for screen readers */}
            <div className="sr-only">
              {fullText}
            </div>

            {/* Animated text */}
            <pre
              aria-hidden="true"
              className="about-terminal-text"
            >
              {typedText}
              {started && isTyping && (
                <span className="about-terminal-cursor" />
              )}
            </pre>

            {/* Final command prompt */}
            {started && !isTyping && (
              <div className="flex items-center gap-2 mt-6 font-code text-xs sm:text-sm about-terminal-prompt">

                <span className="text-emerald-400 font-semibold">
                  ahmed@portfolio
                </span>

                <span className="text-accent font-bold">$</span>

                <span className="about-terminal-cursor" />

              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
