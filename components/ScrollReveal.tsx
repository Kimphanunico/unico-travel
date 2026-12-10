"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades and slides page sections up as they scroll into view, the way
// ypresets does. Sections already on screen at load are left alone so the
// hero never flashes blank.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main section > div, main section > article")
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
