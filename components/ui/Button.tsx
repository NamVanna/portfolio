import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn, isExternalUrl } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

const base =
  "group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,color,box-shadow] duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-fg shadow-[0_0_0_1px_rgb(var(--accent-rgb)/0.4),0_8px_24px_-8px_rgb(var(--accent-rgb)/0.45)] hover:bg-accent-strong",
  secondary:
    "border border-line-strong bg-tint/[0.03] text-fg hover:border-tint/25 hover:bg-tint/[0.07]",
  ghost: "text-muted hover:bg-tint/[0.05] hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm sm:text-[0.9375rem]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
  download?: boolean;
  "aria-label"?: string;
  onClick?: () => void;
}

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: never };

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button(props: LinkProps | NativeButtonProps) {
  if (typeof props.href === "string") {
    const { href, download, variant, size, className, children, onClick } = props as LinkProps;
    const classes = buttonClasses(variant, size, className);
    const label = props["aria-label"];
    const external = isExternalUrl(href);

    if (download || external || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={label}
          onClick={onClick}
          download={download || undefined}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={label} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const { variant, size, className, children, type = "button", ...rest } = props as NativeButtonProps;
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
