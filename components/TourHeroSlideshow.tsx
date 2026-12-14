"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

// Slow crossfade between real photos. The hero box is short and wide while
// the photos are closer to landscape/portrait, so object-contain is used to
// always show the whole photo intact -- any leftover space on the sides is
// filled with a soft, darkened copy of the same photo so the box still reads
// as full, rather than empty bars.
//
// Performance: the soft backdrop is a tiny (48px) version of the photo scaled
// up, which the browser smooths for free. A CSS blur on six full-size layers
// made scrolling the page below the hero stutter. Photos that are not showing
// are hidden outright, and the slideshow stands still while off screen.
export default function TourHeroSlideshow({ images }: { images: string[] }) {
  const { locale } = useLanguage();
  const vi = locale === "vi";
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Visitors who ask their device for reduced motion start on a still photo.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  // A fresh timer after every change, so picking a dot always gives the new
  // photo a full 3 seconds before the slideshow moves on.
  useEffect(() => {
    if (images.length < 2 || paused || !inView) return;
    const id = setTimeout(() => {
      setActive((i) => (i + 1) % images.length);
    }, 3000);
    return () => clearTimeout(id);
  }, [images.length, paused, inView, active]);

  return (
    <div ref={rootRef} data-no-reveal className="absolute inset-0 overflow-hidden bg-ink">
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-[opacity,visibility] duration-[900ms] ease-in-out ${
            i === active ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="48px"
            quality={40}
            aria-hidden="true"
            className="scale-110 object-cover"
          />
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          <Image
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-contain"
          />
        </div>
      ))}

      {images.length > 1 && (
        <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:bottom-5 sm:right-6 sm:top-auto">
          <div className="flex items-center gap-1 rounded-full border border-white/30 bg-black/25 px-3 py-2 backdrop-blur-md">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={vi ? `Xem ảnh ${i + 1}` : `Show photo ${i + 1}`}
                aria-current={i === active}
                className="group flex h-4 items-center px-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === active
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/55 group-hover:bg-white/85"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={
              paused
                ? vi ? "Phát ảnh tự động" : "Play slideshow"
                : vi ? "Tạm dừng ảnh tự động" : "Pause slideshow"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition hover:bg-black/40"
          >
            {paused ? (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
