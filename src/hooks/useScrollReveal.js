import { useEffect, useRef } from "react";

/**
 * useScrollReveal — attaches IntersectionObserver to any element ref.
 * Adds "revealed" class when element enters the viewport, with safe fallbacks
 * for tall sections, reduced-motion preferences, and browsers without IntersectionObserver.
 */
export const useScrollReveal = (threshold = 0.05) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      el.classList.add("revealed");
      return;
    }

    // Reveal immediately if already within or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add("revealed");
      return;
    }

    // Cap threshold low so very tall sections on mobile still trigger reliably
    const effectiveThreshold = Math.min(threshold, 0.04);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      { threshold: effectiveThreshold, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
};

/**
 * useMultiScrollReveal — observes multiple children of a container.
 * Adds "revealed" to each child individually (for stagger support via CSS delay).
 */
export const useMultiScrollReveal = (threshold = 0.05) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const children = Array.from(container.children);
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      children.forEach((child) => child.classList.add("revealed"));
      return;
    }

    const observers = children.map((child) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            child.classList.add("revealed");
            obs.unobserve(child);
          }
        },
        { threshold: Math.min(threshold, 0.05) }
      );
      obs.observe(child);
      return obs;
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [threshold]);

  return containerRef;
};
