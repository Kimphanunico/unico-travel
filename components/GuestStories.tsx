"use client";

import Image from "next/image";
import { useState } from "react";
import { featuredReview, guestMoments, guestNotes } from "@/lib/guests";
import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-5 w-5 ${i < count ? "fill-terracotta" : "fill-ink/15"}`}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function GuestStories() {
  const { locale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const review = featuredReview;
  const [first, ...rest] = review.quote;

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-terracotta">
          {t("home.testimonialsTag")}
        </p>
        <h2 className="font-serif mt-4 text-center text-3xl text-ink sm:text-4xl">
          {t("home.testimonialsHeading")}
        </h2>

        {/* Featured review: photos left, words right */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="relative pb-14 pr-10 sm:pr-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand">
              <Image
                src={review.photos[0].src}
                alt={review.photos[0].alt}
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[3/4] w-[38%] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-sand shadow-xl">
              <Image
                src={review.photos[1].src}
                alt={review.photos[1].alt}
                fill
                sizes="(min-width: 1024px) 220px, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <figure>
            <Stars count={review.rating} />
            <blockquote className="mt-6 space-y-4 leading-relaxed text-ink/80">
              <p className="text-lg text-ink">&ldquo;{first}&rdquo;</p>
              {open &&
                rest.map((p, i) => (
                  <p key={i} className="text-base">
                    {p}
                  </p>
                ))}
            </blockquote>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="mt-4 text-xs uppercase tracking-widest text-ink underline decoration-terracotta underline-offset-8 hover:text-terracotta"
            >
              {open ? t("home.reviewLess") : t("home.reviewMore")}
            </button>
            <figcaption className="mt-8 border-t border-ink/10 pt-6">
              <p className="font-serif text-xl text-ink">{review.names}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-terracotta">
                {pick(review.route, locale)}
              </p>
              {locale === "vi" && (
                <p className="mt-3 text-xs text-ink/45">{t("home.reviewOriginal")}</p>
              )}
            </figcaption>
          </figure>
        </div>

        {/* Short notes guests sent us */}
        <div className="mx-auto mt-20 grid max-w-4xl gap-6 sm:grid-cols-1">
          {guestNotes.map((n) => (
            <figure key={n.name} className="rounded-[1.75rem] border border-ink/10 bg-cream px-8 py-10 text-center sm:px-14">
              <div className="flex justify-center">
                <Stars count={n.rating} />
              </div>
              <blockquote className="font-serif mt-6 text-balance text-2xl leading-snug text-ink sm:text-3xl">
                &ldquo;{n.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-widest text-terracotta">
                {n.name}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Moments from guests' trips */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guestMoments.map((m) => (
            <figure key={m.src} className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
              <Image
                src={m.src}
                alt={m.alt}
                fill
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: m.position }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm text-white">
                {pick(m.caption, locale)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
