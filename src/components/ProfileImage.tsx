
import {
  Code2,
  Database,
  Sparkles,
  User,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { personal } from '@/data/personal';

const profileImageUrl = `${import.meta.env.BASE_URL}profile.jpg`;

type TechBadgeProps = {
  label: string;
  icon: LucideIcon;
  color: string;
  position: string;
  delay: string;
};

function TechBadge({
  label,
  icon: Icon,
  color,
  position,
  delay,
}: TechBadgeProps) {
  return (
    <div
      className={`hero-tech-badge ${position}`}
      style={{ animationDelay: delay }}
      title={label}
      role="img"
      aria-label={label}
    >
      <Icon
        className={color}
        size={21}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

export default function ProfileImage() {
  return (
    <div className="hero-profile relative mx-auto flex-shrink-0">

      {/* Soft glow behind the portrait */}
      <div className="absolute -inset-7 rounded-[2.5rem] bg-accent/15 blur-3xl" />

      {/* Main portrait card */}
      <div className="relative rounded-[2rem] bg-gradient-to-br from-accent via-accent/45 to-teal-400/70 p-[2px] shadow-2xl">
        <div className="relative h-56 w-44 overflow-hidden rounded-[calc(2rem-2px)] bg-surface-alt sm:h-64 sm:w-52 lg:h-80 lg:w-64">

          <img
            src={profileImageUrl}
            alt={personal.name}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </div>

      {/* Floating technology badges */}

      <TechBadge
        label="Airflow"
        icon={Workflow}
        color="text-sky-400"
        position="hero-tech-airflow"
        delay="0s"
      />

      <TechBadge
        label="Python"
        icon={Code2}
        color="text-amber-400"
        position="hero-tech-python"
        delay="0.8s"
      />

      <TechBadge
        label="SQL"
        icon={Database}
        color="text-blue-400"
        position="hero-tech-sql"
        delay="1.35s"
      />

      <TechBadge
        label="Spark"
        icon={Sparkles}
        color="text-orange-400"
        position="hero-tech-spark"
        delay="0.45s"
      />
    </div>
  );
}
