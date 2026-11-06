import { Briefcase, GraduationCap, Users } from "lucide-react";
import { Experience } from "@/lib/data/portfolio";

interface TimelineItemProps {
  item: Experience;
  isLast?: boolean;
}

export default function TimelineItem({ item, isLast = false }: TimelineItemProps) {
  const getIcon = () => {
    switch (item.type) {
      case "work":
        return <Briefcase size={14} />;
      case "education":
        return <GraduationCap size={14} />;
      case "organization":
        return <Users size={14} />;
      default:
        return <Briefcase size={14} />;
    }
  };

  const getTypeLabel = () => {
    switch (item.type) {
      case "work":
        return "Work Experience";
      case "education":
        return "Education";
      case "organization":
        return "Bootcamp & Award";
      default:
        return item.type;
    }
  };

  return (
    <div className="relative pl-7 md:pl-8 pb-8 group">
      {/* Vertical Timeline Divider Line */}
      {!isLast && (
        <div className="absolute left-[11px] top-6 bottom-0 w-[1px] bg-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:bg-[var(--color-border-hairline,rgba(255,255,255,0.09))]" />
      )}

      {/* Timeline Bullet Indicator */}
      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] flex items-center justify-center shrink-0">
        {getIcon()}
      </div>

      {/* Main Content */}
      <div className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-4 md:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] block mb-0.5">
              {getTypeLabel()}
            </span>
            <h3 className="text-base font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
              {item.role}
            </h3>
          </div>
          <span className="text-xs font-mono text-[var(--color-text-muted,#8c8c95)] shrink-0">
            {item.period}
          </span>
        </div>

        <div className="text-sm font-medium text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-3">
          <span>{item.company}</span>
          {item.location && (
            <span className="text-xs text-[var(--color-text-muted,#8c8c95)] font-normal">
              {" "}
              — {item.location}
            </span>
          )}
        </div>

        {item.summary && (
          <p className="text-xs md:text-sm text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-3">
            {item.summary}
          </p>
        )}

        {item.description_bullets.length > 0 && (
          <ul className="space-y-2 text-xs md:text-sm text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] leading-relaxed list-disc list-outside pl-4">
            {item.description_bullets.map((bullet, idx) => (
              <li key={idx} className="marker:text-[var(--color-text-muted,#8c8c95)]">
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
