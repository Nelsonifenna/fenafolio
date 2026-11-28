import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** Opens in a new tab with an outward arrow icon. */
  external?: boolean;
  className?: string;
}

const base =
  "group inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium transition-colors duration-300";

const variants = {
  primary: "bg-ink text-paper hover:bg-accent",
  secondary:
    "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonLinkProps) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      <Icon
        aria-hidden
        className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </>
  );
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
