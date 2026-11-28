type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const RingsIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <circle cx="12" cy="19" r="7" />
    <circle cx="20" cy="19" r="7" />
    <path d="M14 8l2-3 2 3-2 2z" />
  </svg>
);

export const CalendarIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <rect x="5" y="7" width="22" height="20" rx="2" />
    <path d="M5 13h22M11 4v5M21 4v5" />
  </svg>
);

export const PinIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M16 28s-9-8-9-15a9 9 0 0 1 18 0c0 7-9 15-9 15z" />
    <circle cx="16" cy="13" r="3" />
  </svg>
);

export const HangerIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M16 9a3 3 0 1 1 3-3" />
    <path d="M16 9v2L4 21a1.5 1.5 0 0 0 1 2.6h22a1.5 1.5 0 0 0 1-2.6L16 11" />
  </svg>
);

export const ClockIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <circle cx="16" cy="16" r="11" />
    <path d="M16 10v6l4 3" />
  </svg>
);

export const ChevronIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const MenuIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const PeopleIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <circle cx="11" cy="11" r="4" />
    <circle cx="22" cy="12" r="3.2" />
    <path d="M3.5 26c0-4.4 3.4-8 7.5-8s7.5 3.6 7.5 8" />
    <path d="M18.5 19.2c1-.8 2.2-1.2 3.5-1.2 3.3 0 6 2.9 6 6.5" />
  </svg>
);

export const GlassIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M9 4h6l-1 9a2 2 0 0 1-4 0z" />
    <path d="M12 15v11M9 27h6" />
    <path d="M18 4h6l-1 9a2 2 0 0 1-4 0z" />
    <path d="M21 15v11M18 27h6" />
  </svg>
);

export const SparkleIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M14 4l2.2 6.8L23 13l-6.8 2.2L14 22l-2.2-6.8L5 13l6.8-2.2z" />
    <path d="M24 20l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
  </svg>
);

export const DinnerIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} {...base}>
    <path d="M9 4v10a3 3 0 0 0 3 3v11M6 4v8M12 4v8" />
    <path d="M23 28V4c-3 2-4 6-4 11h4" />
  </svg>
);

const ICONS = {
  people: PeopleIcon,
  rings: RingsIcon,
  glass: GlassIcon,
  sparkle: SparkleIcon,
  dinner: DinnerIcon,
} as const;

export function ItineraryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name as keyof typeof ICONS] ?? ClockIcon;
  return <Icon className={className} />;
}
