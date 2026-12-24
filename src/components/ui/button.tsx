"use client";

import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { parseSectionHref } from "@/config/navigation";
import { SectionLink } from "@/components/shared/section-link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[var(--button-h)] items-center justify-center gap-2 rounded-full text-sm font-medium transition-[transform,background-color,border-color,color] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-[#0b0b0d] shadow-[0_10px_24px_rgba(249,115,22,0.18)] hover:bg-accent-secondary hover:shadow-[0_12px_28px_rgba(249,115,22,0.26)] active:translate-y-px",
        secondary:
          "border border-border bg-surface text-text hover:border-accent/50 hover:text-accent hover:shadow-[var(--shadow-soft)]",
        ghost: "text-text-secondary hover:bg-surface hover:text-text",
      },
      padding: {
        default: "px-5",
        none: "px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      padding: "default",
    },
  },
);

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  magnetic?: boolean;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonLinkProps = CommonProps & {
  href: string;
  external?: boolean;
  download?: string;
  magnetic?: boolean;
};

export function Button({
  className,
  variant,
  padding,
  magnetic = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, padding }), className)}
      data-magnetic={magnetic ? "true" : undefined}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  className,
  variant,
  padding,
  href,
  external,
  download,
  magnetic = false,
  children,
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, padding }), className);
  const magneticAttr = magnetic ? "true" : undefined;

  if (external || download) {
    return (
      <a
        className={classes}
        href={href}
        download={download}
        data-magnetic={magneticAttr}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : undefined)}
      >
        {children}
      </a>
    );
  }

  if (parseSectionHref(href)) {
    return (
      <SectionLink className={classes} href={href} data-magnetic={magneticAttr}>
        {children}
      </SectionLink>
    );
  }

  return (
    <Link className={classes} href={href} data-magnetic={magneticAttr}>
      {children}
    </Link>
  );
}
