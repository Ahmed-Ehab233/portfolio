
import { ArrowDown, Mail, FileText } from 'lucide-react';
import { personal } from '@/data/personal';
import ProfileImage from '@/components/ProfileImage';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Hero() {
  const ref = useScrollReveal<HTMLElement>();

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center bg-surface-alt bg-dot-grid pt-24 pb-16 overflow-hidden"
    >
      <div className="hero-content-container relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="flex w-full max-w-[1120px] mx-auto flex-col lg:flex-row items-center justify-center gap-14 lg:gap-20">

          {/* Profile image and floating technologies */}
          <div className="flex-shrink-0" data-reveal>
            <ProfileImage />
          </div>

          {/* Hero content */}
          <div className="text-center lg:text-left flex-1 min-w-0" data-reveal>

            <h1 className="hero-name mb-5">
              {personal.name}
            </h1>

            <p className="text-xl sm:text-2xl lg:text-[1.7rem] text-accent font-medium mb-4">
              {personal.headline}
            </p>

            <p className="text-sm sm:text-base text-content-subtle mb-5 tracking-wide font-mono leading-relaxed">
              {personal.tagline}
            </p>

            <p className="text-sm sm:text-base text-content-muted max-w-xl mx-auto lg:mx-0 leading-relaxed mb-9">
              {personal.studyStatus}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <button
                onClick={scrollToContact}
                className="btn-primary inline-flex items-center gap-2"
              >
                <Mail size={16} />
                Get in touch
              </button>

              {personal.resumeUrl ? (
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <FileText size={16} />
                  Resume
                </a>
              ) : (
                <button
                  onClick={scrollToContact}
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <FileText size={16} />
                  Resume
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-content-subtle hover:text-accent transition-colors"
        aria-label="Scroll to About section"
      >
        <ArrowDown size={19} className="animate-bounce" />
      </button>
    </section>
  );
}
