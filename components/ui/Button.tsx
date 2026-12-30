import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost" | "aurora";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "button-primary",
  secondary: "button-secondary",
  ghost: "button-ghost",
  aurora: "button-aurora",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-3 text-sm",
  lg: "min-h-[52px] px-6 py-3.5 text-[15px]",
};

export type ButtonAsLinkProps = {
  variant?: Variant;
  size?: Size;
  href: string;
  className?: string;
  children?: React.ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export type ButtonAsButtonProps = {
  variant?: Variant;
  size?: Size;
  href?: undefined;
  type?: "button" | "submit" | "reset";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">;

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function classFor(variant: Variant, size: Size, className?: string) {
  return ["studio-button", variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const {
      href,
      variant = "primary",
      size = "md",
      className,
      children,
      ...rest
    } = props;
    return (
      <Link
        href={href}
        className={classFor(variant, size, className)}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const btn = props as ButtonAsButtonProps;
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    type = "button",
    ...rest
  } = btn;
  return (
    <button
      type={type}
      className={classFor(variant, size, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
