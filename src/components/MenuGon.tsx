"use client";

import { useRef, type ReactNode } from "react";

/** Menu gập trên điện thoại (<details>); bấm một mục là tự đóng. */
export function MenuGon({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details className="menu-gon" ref={ref}>
      <summary aria-label="Mở menu">Menu</summary>
      <nav
        aria-label="Điều hướng"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a") && ref.current) ref.current.open = false;
        }}
      >
        {children}
      </nav>
    </details>
  );
}
