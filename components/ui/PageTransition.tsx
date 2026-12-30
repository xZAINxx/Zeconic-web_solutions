"use client";

import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <MotionConfig reducedMotion="user">
      <div key={pathname} className="page-enter">
        {children}
      </div>
    </MotionConfig>
  );
}
