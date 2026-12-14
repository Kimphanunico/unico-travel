"use client";

import Image from "next/image";
import Link from "next/link";
import { guestReviews, reviewSummary, reviewText } from "@/lib/guests";
import { useLanguage } from "@/components/LanguageProvider";
import { loc, pick } from "@/lib/i18n";
import ReviewStars from "@/components/ReviewStars";

const T = {
  tag: loc("Reviews", "Đánh giá"),
  headingA: loc("Loved by", "Được yêu mến bởi"),
  headingB: loc("travelers.", "du khách."),
  from: loc("from {n} guest reviews", "từ {n} đánh giá của khách"),
  seeAll: loc("See all reviews", "Xem tất cả đánh giá"),
  readMore: loc("Read more", "Đọc thêm"),
  guest: loc("Unico guest", "Khách của Unico"),
  shareTitle: loc("Travelled with us?", "Bạn đã đi cùng chúng tôi?"),
  shareBody: loc("We would love to hear how your trip went.", "Chúng tôi rất muốn nghe chuyến đi của bạn thế nào."),
  shareCta: loc("Share your story", "Chia sẻ câu chuyện"),
  readAll: loc("Read all reviews", "Đọc tất cả đánh giá"),
};

export default function GuestReviews() {
  const { locale } = useLanguage();
  const tt = (k: keyof typeof T) => pick(T[k], locale);
  const { count, avg } = reviewSummary();
  const homeReviews = guestReviews.slice(0, 6);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-terracotta">{tt("tag")}</p>
            <h2 className="font-serif mt-3 text-5xl text-ink sm:text-6xl">
              {tt("headingA")}
              <br />
              <span className="bg-gradient-to-r from-terracotta to-[#e9bf94] bg-clip-text text-transparent">
                {tt("headingB")}
              </span>
            </h2>
          </div>
          <div className="flex items-end gap-5">
            <p className="font-serif text-6xl leading-none text-ink sm:text-7xl">
              {avg.toFixed(1)}
              <span className="text-3xl text-ink/40">/5</span>
            </p>
            <div className="pb-1">
              <ReviewStars count={Math.round(avg)} size="h-4 w-4" />
              <p className="mt-2 text-sm text-ink/60">{tt("from").replace("{n}", String(count))}</p>
              <Link href="/reviews" className="mt-1 inline-block text-sm text-terracotta underline underline-offset-4">
                {tt("seeAll")}
              </Link>
            </div>
          </div>
        </div>

        <div className={`mt-12 grid gap-6 ${homeReviews.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {homeReviews.map((r) => {
            const text = reviewText(r, locale);
            return (
            <figure key={r.id} className="flex flex-col rounded-[2rem] border border-ink/10 bg-white p-4 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand">
                <Image
                  src={r.photo.src}
                  alt={r.photo.alt}
                  fill
                  sizes="(min-width: 768px) 360px, 90vw"
                  className="object-cover"
                  style={{ objectPosition: r.photo.position }}
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <ReviewStars count={r.rating} size="h-4 w-4" />
                <blockquote className="mt-4 flex-1 italic leading-relaxed text-ink/85">
                  <p className="line-clamp-6">&ldquo;{text.paragraphs[0]}&rdquo;</p>
                  {(text.paragraphs.length > 1 || text.paragraphs[0].length > 260) && (
                    <Link href={`/reviews#${r.id}`} className="mt-2 inline-block text-sm not-italic text-terracotta underline underline-offset-4">
                      {tt("readMore")}
                    </Link>
                  )}
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-ink">{r.name}</p>
                  <p className="text-xs text-ink/55">
                    {tt("guest")}
                    {r.trip && <> · <span className="text-terracotta">{pick(r.trip, locale)}</span></>}
                  </p>
                </figcaption>
              </div>
            </figure>
            );
          })}

          {homeReviews.length < 3 && (
          <div className="flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-ink/20 bg-cream p-8 text-center">
            <h3 className="font-serif text-2xl text-ink">{tt("shareTitle")}</h3>
            <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-ink/60">{tt("shareBody")}</p>
            <Link href="/contact" className="mt-6 rounded-full bg-terracotta px-6 py-3 text-sm uppercase tracking-widest text-white hover:bg-terracotta-dark">
              {tt("shareCta")}
            </Link>
          </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <Link href="/reviews" className="inline-block rounded-full border border-ink/60 px-8 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white">
            {tt("readAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
