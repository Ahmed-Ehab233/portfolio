
import {
  Code2,
  Database,
  Sparkles,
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

      {/* Soft glow behind the frame */}
      <div className="absolute -inset-8 rounded-[3rem] bg-accent/15 blur-3xl" />

      {/* Main profile frame */}
      <div className="hero-profile-frame relative">

        {/* Portrait */}
        <div className="hero-profile-photo">
          <img
            src={profileImageUrl}
            alt={personal.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Availability status */}
        <div className="hero-profile-status">
          <span className="hero-status-dot" />
          <span>Open to Work</span>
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
