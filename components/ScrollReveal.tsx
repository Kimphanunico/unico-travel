"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll motion in the style of ypresets: blocks slide up 24px and fade in,
// cards in a grid arrive one after another, images below the fold settle from
// a slight zoom, and hero text drifts up slower than the page. Everything that
// is already on screen at load is left alone so the first view never flashes.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const main = document.querySelector("main") ?? document.body;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
    );

    const register = (el: HTMLElement, cls: string, delayMs = 0, animateNow = false) => {
      if (el.dataset.rv) return;
      el.dataset.rv = "1";
      el.classList.add(cls);
      if (delayMs) el.style.transitionDelay = `${delayMs}ms`;
      if (animateNow) {
        // Newly inserted content (tab switch, "show all", filters): fade it in.
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-visible")));
      } else {
        io.observe(el);
      }
    };

    const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

    const scan = (initial: boolean) => {
      // 1) Section blocks.
      main.querySelectorAll<HTMLElement>("section > div, section > article").forEach((el) => {
        if (el.dataset.rv) return;
        if (initial && !belowFold(el)) { el.dataset.rv = "0"; return; }
        register(el, "reveal", 0, !initial && !belowFold(el));
      });

      // 2) Cards in grids and lists arrive one after another.
      main.querySelectorAll<HTMLElement>(".grid").forEach((grid) => {
        Array.from(grid.children).forEach((child, i) => {
          const el = child as HTMLElement;
          if (el.dataset.rv) return;
          if (initial && !belowFold(el)) { el.dataset.rv = "0"; return; }
          register(el, "reveal-card", Math.min(i % 3, 2) * 60, !initial && !belowFold(el));
        });
      });

      // 3) Images below the fold settle from a slight zoom.
      main.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
        if (img.dataset.rv || img.closest("[data-no-reveal]")) return;
        if (initial && !belowFold(img)) { img.dataset.rv = "0"; return; }
        register(img, "media-zoom", 0, !initial && !belowFold(img));
      });
    };

    scan(true);

    // Pick up content React adds later (tabs, "show all", filters).
    let pending = false;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        scan(false);
      });
    });
    mo.observe(main, { childList: true, subtree: true });

    // Hero text drifts up slower than the page and softens as it leaves.
    const heroText = document.querySelector<HTMLElement>("[data-hero-text]");
    let raf = 0;
    const onScroll = () => {
      if (!heroText || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, 600);
        heroText.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
        heroText.style.opacity = String(Math.max(0, 1 - y / 420));
      });
    };
    if (heroText) window.addEventListener("scroll", onScroll, { passive: true });

    // Safety net: if the browser was too busy to report an element, show
    // anything that is on screen but still hidden once scrolling pauses.
    let idle = 0;
    const revealStragglers = () => {
      main.querySelectorAll<HTMLElement>(".reveal:not(.is-visible), .reveal-card:not(.is-visible), .media-zoom:not(.is-visible)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    };
    const onScrollIdle = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(revealStragglers, 160);
    };
    window.addEventListener("scroll", onScrollIdle, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScrollIdle);
      window.clearTimeout(idle);
      if (heroText) {
        window.removeEventListener("scroll", onScroll);
        heroText.style.transform = "";
        heroText.style.opacity = "";
      }
    };
  }, [pathname]);

  return null;
}
