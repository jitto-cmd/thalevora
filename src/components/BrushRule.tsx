interface BrushRuleProps {
  className?: string;
}

/** Fine gold brush rule used as a restrained accent above headlines. */
export function BrushRule({ className }: BrushRuleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 14"
      width="240"
      height="14"
      fill="none"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <path
        d="M2 11.5C46 4 118 1.5 176 3.2c24 .7 44 2.4 62 5.3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
