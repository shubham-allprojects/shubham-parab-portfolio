"use client";

import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { parseSectionHref } from "@/config/navigation";
import { SectionLink } from "@/components/shared/section-link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[var(--button-h)] items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[transform,background-color,border-color,color] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-[#0b0b0d] hover:bg-accent-secondary active:translate-y-px",
        secondary:
          "border border-border bg-surface text-text hover:border-accent/50 hover:text-accent",
        ghost: "text-text-secondary hover:bg-surface hover:text-text",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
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
};

export function Button({
  className,
  variant,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant }), className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  className,
  variant,
  href,
  external,
  download,
  children,
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant }), className);

  if (external || download) {
    return (
      <a
        className={classes}
        href={href}
        download={download}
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
      <SectionLink className={classes} href={href}>
        {children}
      </SectionLink>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
