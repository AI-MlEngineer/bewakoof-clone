"use client";

import { useEffect, useRef } from "react";

type ScrollerProps = {
  children: React.ReactNode;
  trackClassName?: string;
  autoPlay?: boolean;
  /** "forward" scrolls left->right visually moving content right-to-left; "reverse" is the opposite */
  direction?: "forward" | "reverse";
  intervalMs?: number;
  showButtons?: boolean;
  buttonStyle?: "dark" | "light";
  step?: number; // pixels to move per tick / per click
};

export default function Scroller({
  children,
  trackClassName = "scroller-track",
  autoPlay = false,
  direction = "forward",
  intervalMs = 3000,
  showButtons = false,
  buttonStyle = "dark",
  step = 280,
}: ScrollerProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const el = trackRef.current;
    if (!el) return;

    const id = setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      if (direction === "forward") {
        // moving right -> left: content shifts left, scrollLeft increases
        if (el.scrollLeft >= maxScroll - 2) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollBy({ left: step, behavior: "smooth" });
        }
      } else {
        // moving left -> right: content shifts right, scrollLeft decreases
        if (el.scrollLeft <= 2) {
          el.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
          el.scrollBy({ left: -step, behavior: "smooth" });
        }
      }
    }, intervalMs);

    return () => clearInterval(id);
  }, [autoPlay, direction, intervalMs, step]);

  const handlePrev = () => {
    trackRef.current?.scrollBy({ left: -step, behavior: "smooth" });
  };
  const handleNext = () => {
    trackRef.current?.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <div className="scroller-wrap">
      {showButtons && (
        <button
          aria-label="Previous"
          className={`nav-btn prev ${buttonStyle === "light" ? "light" : ""}`}
          onClick={handlePrev}
        >
          ‹
        </button>
      )}
      <div className={trackClassName} ref={trackRef}>
        {children}
      </div>
      {showButtons && (
        <button
          aria-label="Next"
          className={`nav-btn next ${buttonStyle === "light" ? "light" : ""}`}
          onClick={handleNext}
        >
          ›
        </button>
      )}
    </div>
  );
}
