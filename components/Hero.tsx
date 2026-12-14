"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Some in-app browsers (Zalo, Messenger, etc.) don't reliably respect
    // the muted/playsInline JSX attributes on mount, which can cause the
    // video to either not autoplay or pop into the native fullscreen
    // player instead of playing inline. Setting these explicitly via the
    // DOM before calling play() fixes it across those browsers.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked by the browser — the gradient/poster stays
        // visible instead, which is an acceptable fallback.
      });
    }
  }, []);

  return (
    <section className="relative flex h-screen min-h-[640px] w-full items-end overflow-hidden">
      {/* Placeholder gradient — shows if no video file is present */}
      <div className="absolute inset-0 z-0 gradient-ocean" />

      {/* Background video — replace /public/videos/hero.mp4 with real footage */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-10 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        poster="/videos/hero-poster.jpg"
        webkit-playsinline="true"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay for text contrast */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />

      <div data-hero-text className="relative z-30 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-10">
        <p
          className="hero-fade text-xs uppercase tracking-[0.3em] text-white/80"
          style={{ "--d": "0.1s" } as CSSProperties}
        >
          {t("home.heroTag")}
        </p>
        <h1 className="font-serif mt-6 max-w-3xl text-balance text-5xl leading-tight text-white sm:text-6xl md:text-7xl">
          {t("home.heroTitle")
            .split(" ")
            .map((word, i) => (
              <Fragment key={`${word}-${i}`}>
              <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                <span
                  className="hero-word"
                  style={{ "--d": `${0.25 + i * 0.12}s` } as CSSProperties}
                >
                  {word}
                </span>
              </span>{" "}
              </Fragment>
            ))}
        </h1>
        <p
          className="hero-fade mt-6 max-w-xl text-balance text-lg text-white/85"
          style={{ "--d": "0.8s" } as CSSProperties}
        >
          {t("home.heroBody")}
        </p>
        <div
          className="hero-fade mt-10 flex flex-wrap gap-4"
          style={{ "--d": "1s" } as CSSProperties}
        >
          <Link
            href="/services"
            className="rounded-full bg-terracotta px-7 py-3 text-sm uppercase tracking-widest text-white transition-colors hover:bg-terracotta-dark"
          >
            {t("home.exploreTours")}
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white px-7 py-3 text-sm uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-ink"
          >
            {t("home.planATrip")}
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 sm:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">{t("home.scroll")}</span>
        <span className="h-10 w-px animate-pulse bg-white/60" />
      </div>
    </section>
  );
}
