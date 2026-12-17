"use client";

import { useEffect, useState } from "react";

export function useScrollSpy(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => element !== null);

    if (!elements.length) return;

    const updateActive = () => {
      const viewportHeight = window.innerHeight;

      const activationLine = viewportHeight * 0.2;

      const current = elements.find((element) => {
        const rect = element.getBoundingClientRect();

        return rect.top <= activationLine && rect.bottom > activationLine;
      });

      if (current) {
        setActive(current.id);
        return;
      }

      const next = elements.find((element) => element.getBoundingClientRect().top > activationLine);

      if (next) {
        setActive(next.id);
      }
    };

    const observer = new IntersectionObserver(updateActive, {
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0,
    });

    elements.forEach((element) => observer.observe(element));

    const handleScroll = () => {
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;

      if (isAtBottom) {
        setActive(ids[ids.length - 1] ?? "");
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    updateActive();

    return () => {
      observer.disconnect();

      window.removeEventListener("scroll", handleScroll);
    };
  }, [ids]);

  return active;
}
