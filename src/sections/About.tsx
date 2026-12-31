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

  // Start typing only when the terminal enters the viewport.
  // Once started, the animation will never restart.
  useEffect(() => {
    const terminal = terminalRef.current;
    if (!terminal) return;

    if (!('IntersectionObserver' in window)) {
      const checkVisibility = () => {
        const rect = terminal.getBoundingClientRect();

        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setStarted(true);
        }
      };

      checkVisibility();

      if (!started) {
        window.addEventListener('scroll', checkVisibility, {
          passive: true,
        });
      }

      return () => {
        window.removeEventListener('scroll', checkVisibility);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px',
      }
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

            {/* Fixed text area: reserves the complete text height */}
            <div className="about-terminal-output">
              {/* Invisible text used to calculate the final height */}
              <pre
                aria-hidden="true"
                className="about-terminal-text about-terminal-measure"
              >
                {fullText}
              </pre>

              {/* Actual typing animation */}
              <pre
                aria-hidden="true"
                className="about-terminal-text about-terminal-animated"
              >
                {typedText}

                {started && isTyping && (
                  <span className="about-terminal-cursor" />
                )}
              </pre>
            </div>

            {/* Reserved prompt space: prevents height changes at completion */}
            <div
              aria-hidden="true"
              className={`flex items-center gap-2 mt-6 font-code text-xs sm:text-sm about-terminal-prompt ${
                started && !isTyping
                  ? 'about-terminal-prompt-visible'
                  : 'about-terminal-prompt-hidden'
              }`}
            >
              <span className="text-emerald-400 font-semibold">
                ahmed@portfolio
              </span>

              <span className="text-accent font-bold">$</span>

              <span className="about-terminal-cursor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
