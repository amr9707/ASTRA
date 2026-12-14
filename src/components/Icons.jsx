// Small inline SVG icons shared across the site.
// Every icon accepts a `className` so size/color can be set with Tailwind.

function StrokeIcon({
  className = "w-4 h-4",
  strokeWidth = 2,
  viewBox = "0 0 24 24",
  children,
}) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ChevronDownIcon({ className = "w-3 h-3 opacity-70" }) {
  return (
    <StrokeIcon className={className} viewBox="0 0 12 12" strokeWidth={1.6}>
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </StrokeIcon>
  );
}

export function UserIcon({ className }) {
  return (
    <StrokeIcon className={className} strokeWidth={2.2}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </StrokeIcon>
  );
}

export function MenuIcon({ className = "w-5 h-5" }) {
  return (
    <StrokeIcon className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </StrokeIcon>
  );
}

export function CloseIcon({ className = "w-5 h-5" }) {
  return (
    <StrokeIcon className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </StrokeIcon>
  );
}

export function HomeIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <StrokeIcon className={className}>
      <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
    </StrokeIcon>
  );
}

export function CompassIcon({ className = "w-5 h-5" }) {
  return (
    <StrokeIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </StrokeIcon>
  );
}

export function WarningIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <StrokeIcon className={className} strokeWidth={2.2}>
      <path d="M12 3 2 21h20z" />
      <path d="M12 10v5M12 18v.5" />
    </StrokeIcon>
  );
}

export function LeafIcon({ className = "w-6 h-6", strokeWidth = 2 }) {
  return (
    <StrokeIcon className={className} strokeWidth={strokeWidth}>
      <path d="M20 4C10 4 4 10 4 20c10 0 16-6 16-16z" />
      <path d="M4 20 14 10" />
    </StrokeIcon>
  );
}

export function PlusCircleIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <StrokeIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M7 12h10" />
    </StrokeIcon>
  );
}

/** ASTRA logo mark: a gold planet with a cyan orbit. */
export function AstraLogo({ className = "h-9 w-9" }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <ellipse
        cx="16"
        cy="16"
        rx="14"
        ry="6"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="1.4"
        transform="rotate(-25 16 16)"
      />
      <circle cx="16" cy="16" r="6.5" fill="#d9a858" />
      <circle cx="27" cy="10.5" r="1.6" fill="#67e8f9" />
    </svg>
  );
}
