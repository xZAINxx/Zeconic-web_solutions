import type { HTMLAttributes } from "react";

export type SectionWrapperProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "div";
};

export function SectionWrapper({
  as: Component = "section",
  className = "",
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <Component
      className={[
        "mx-auto w-[min(1240px,100%_-_2_*_var(--gutter))] py-14 md:py-20",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Component>
  );
}
