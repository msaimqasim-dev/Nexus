import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type BaseProps = {
  label: string;
  variant?: "accent" | "light";
  className?: string;
};

type LinkProps = BaseProps & { href: string; type?: never } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className"
  >;
type ButtonProps = BaseProps & { href?: never } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className"
  >;

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2.5 11.5L11.5 2.5M11.5 2.5H4.5M11.5 2.5V9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Button with the reference's text-slide + icon hover interaction.
 * Renders a Next <Link> when `href` is provided, otherwise a <button>.
 */
export function Button(props: LinkProps | ButtonProps) {
  const { label, variant = "accent", className = "" } = props;
  const inner = (
    <>
      <span className="btn-text" aria-hidden="true">
        <span>{label}</span>
        <span>{label}</span>
      </span>
      <span className="sr-only">{label}</span>
      <span className="btn-icon">
        <span className="btn-icon-bg" />
        <ArrowIcon />
      </span>
      <span className="btn-bg" />
    </>
  );
  const classes = `btn ${variant === "light" ? "is-light" : ""} ${className}`.trim();

  if ("href" in props && props.href) {
    const { href, label: _l, variant: _v, className: _c, ...rest } = props;
    // Hash links use a plain anchor so Lenis handles the smooth scroll.
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes} {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  const { label: _l, variant: _v, className: _c, href: _h, ...rest } = props as ButtonProps;
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}
