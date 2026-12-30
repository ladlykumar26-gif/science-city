interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="17"
        ry="7"
        transform="rotate(-28 20 20)"
        stroke="#EBD07A"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="17"
        ry="7"
        transform="rotate(28 20 20)"
        stroke="#D4AF37"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path
        d="M20 6L27.5 14L20 34L12.5 14L20 6Z"
        stroke="#F5F3EE"
        strokeWidth="0.85"
        strokeOpacity="0.55"
      />
      <circle cx="20" cy="20" r="3" fill="#D4AF37" />
      <circle cx="33.5" cy="12.5" r="1.4" fill="#F5F3EE" />
    </svg>
  );
}
