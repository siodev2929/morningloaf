"use client";

import { useEffect } from "react";

// Marks <html> with nav-top while the page sits within 24px of the top.
// Without this class the fixed nav shows its ink band (the no-JS state).
// layout.tsx's inline script adds nav-top before first paint when the URL has
// no hash; this component corrects it on mount and keeps it in sync.
export function NavState() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      root.classList.toggle("nav-top", window.scrollY <= 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("nav-top");
    };
  }, []);
  return null;
}
