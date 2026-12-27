"use client";
import { useEffect } from "react";

/** Marks each section when a third of it is on the screen, and CSS plays its shot once. */
export function Watch() {
  useEffect(() => {
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.go = "";
      seen.unobserve(e.target);
    }), { threshold: 0.3 });
    document.querySelectorAll(".os").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return null;
}
