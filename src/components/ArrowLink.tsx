import Link from "next/link";
import type { ReactNode } from "react";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  /** gold = underline in muted gold; plain = no rule; light = on deep teal. */
  variant?: "gold" | "plain" | "light";
  className?: string;
}

/** Understated text link with a directional glyph — one primary action per section. */
export function ArrowLink({ href, children, variant = "gold", className }: ArrowLinkProps) {
  const classes = ["arrow-link"];
  if (variant === "plain") classes.push("arrow-link--plain");
  if (variant === "light") classes.push("arrow-link--light");
  if (variant === "gold") classes.push("arrow-link--gold");
  if (className) classes.push(className);

  return (
    <Link className={classes.join(" ")} href={href}>
      <span>{children}</span>
      <span className="arrow-link__glyph" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
