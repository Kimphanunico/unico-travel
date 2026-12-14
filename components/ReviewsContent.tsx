"use client";

import Image from "next/image";
import Link from "next/link";
import { guestMoments, guestReviews, reviewSummary, reviewText } from "@/lib/guests";
import { useLanguage } from "@/components/LanguageProvider";
import { loc, pick } from "@/lib/i18n";
import ReviewStars from "@/components/ReviewStars";
import Breadcrumbs from "@/components/Breadcrumbs";

const T = {
  tag: loc("Reviews", "Đánh giá"),
  headingA: loc("Loved by", "Được yêu mến bởi"),
  headingB: loc("travelers.", "du khách."),
  from: loc("from {n} guest reviews", "từ {n} đánh giá của khách"),
  guest: loc("Unico guest", "Khách của Unico"),
  original: loc("Original review, in English.", "Đánh giá gốc bằng tiếng Anh."),
  moments: loc("Moments from our guests' trips", "Khoảnh khắc từ chuyến đi của khách"),
  ctaTitle: loc("Travelled with us?", "Bạn đã đi cùng chúng tôi?"),
  ctaBody: loc("We would love to hear how your trip went, and to share a photo if you are happy for us to.", "Chúng tôi rất muốn nghe chuyến đi của bạn thế nào, và đăng ảnh của bạn nếu bạn đồng ý."),
  ctaBtn: loc("Share your story", "Chia sẻ câu chuyện"),
  home: loc("Home", "Trang chủ"),
};

export default function ReviewsContent() {
  const { locale } = useLanguage();
  const tt = (k: keyof typeof T) => pick(T[k], locale);
  const { count, avg } = reviewSummary();

  return (
    <div>
      <div className="h-[84px] lg:h-[117px]" />
      <div className="border-b border-ink/10 bg-cream">
        <div className="mx-auto flex min-h-[46px] max-w-7xl items-center px-6 lg:px-10">
          <Breadcrumbs items={[{ label: tt("home"), href: "/" }, { label: tt("tag") }]} />
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-terracotta">{tt("tag")}</p>
            <h1 className="font-serif mt-3 text-5xl text-ink sm:text-6xl">
              {tt("headingA")}
              <br />
              <span className="bg-gradient-to-r from-terracotta to-[#e9bf94] bg-clip-text text-transparent">{tt("headingB")}</span>
            </h1>
          </div>
          <div className="flex items-end gap-5">
            <p className="font-serif text-6xl leading-none text-ink sm:text-7xl">
              {avg.toFixed(1)}
              <span className="text-3xl text-ink/40">/5</span>
            </p>
            <div className="pb-1">
              <ReviewStars count={Math.round(avg)} size="h-4 w-4" />
              <p className="mt-2 text-sm text-ink/60">{tt("from").replace("{n}", String(count))}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-6 py-14 lg:px-10">
        {guestReviews.map((r) => {
          const text = reviewText(r, locale);
          return (
          <figure id={r.id} key={r.id} className="scroll-mt-40 grid gap-8 rounded-[2rem] border border-ink/10 bg-white p-4 shadow-sm md:grid-cols-[0.9fr_1.1fr] md:p-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand md:aspect-auto md:min-h-[22rem]">
              <Image src={r.photo.src} alt={r.photo.alt} fill sizes="(min-width: 768px) 480px, 90vw" className="object-cover" style={{ objectPosition: r.photo.position }} />
            </div>
            <div className="flex flex-col justify-center px-2 py-4 md:pr-8">
              <ReviewStars count={r.rating} />
              <blockquote className="mt-5 space-y-4 italic leading-relaxed text-ink/85">
                {text.paragraphs.map((p, i) => (
                  <p key={i}>&ldquo;{p}&rdquo;</p>
                ))}
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-semibold text-ink">{r.name}</p>
                <p className="text-sm text-ink/55">
                  {tt("guest")}
                  {r.trip && <> · <span className="text-terracotta">{pick(r.trip, locale)}</span></>}
                </p>
                {text.note && <p className="mt-2 text-xs text-ink/45">{text.note}</p>}
              </figcaption>
            </div>
          </figure>
          );
        })}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 lg:px-10">
        <h2 className="font-serif text-3xl text-ink">{tt("moments")}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guestMoments.map((m) => (
            <figure key={m.src} className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
              <Image src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: m.position }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm text-white">{pick(m.caption, locale)}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center text-white lg:px-10">
          <h2 className="font-serif text-balance text-3xl sm:text-4xl">{tt("ctaTitle")}</h2>
          <p className="mt-4 text-balance text-white/85">{tt("ctaBody")}</p>
          <Link href="/contact" className="mt-7 inline-block rounded-full bg-white px-8 py-3 text-sm uppercase tracking-widest text-ink hover:bg-cream">
            {tt("ctaBtn")}
          </Link>
        </div>
      </section>
    </div>
  );
}
