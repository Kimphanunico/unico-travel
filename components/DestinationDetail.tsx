"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Destination } from "@/lib/destinations";
import type { Tour } from "@/lib/tours";
import TourCard from "@/components/TourCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import TourStyleFinder from "@/components/TourStyleFinder";
import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n";
import { toStyleKey } from "@/lib/travelStyles";

export default function DestinationDetail({
  destination,
  destinationTours,
}: {
  destination: Destination;
  destinationTours: Tour[];
}) {
  const { locale, t } = useLanguage();
  const name = pick(destination.name, locale);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dayTrips = destinationTours.filter((tour) => tour.days === 1);
  const multiDay = destinationTours.filter((tour) => tour.days > 1);
  const hasBothGroups = dayTrips.length > 0 && multiDay.length > 0;
  const [view, setView] = useState<"multi" | "day">("multi");
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 6;
  const activeTours = !hasBothGroups
    ? destinationTours
    : view === "day"
    ? dayTrips
    : multiDay;
  const visibleTours = showAll ? activeTours : activeTours.slice(0, INITIAL_COUNT);
  const availableStyleKeys = Array.from(
    new Set(destinationTours.map((tour) => toStyleKey(tour.category.en)))
  );

  // Deep links such as /destinations/vietnam#day-trips open the right tab.
  useEffect(() => {
    if (window.location.hash === "#day-trips") setView("day");
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Same fix as the homepage hero: some in-app browsers don't respect
    // the muted/playsInline JSX attributes on mount, which can block
    // autoplay or force the native fullscreen player. Setting these
    // explicitly via the DOM before calling play() avoids that.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked — the poster/gradient stays visible instead.
      });
    }
  }, []);

  return (
    <div>
      {/* Spacer to clear the fixed header (always solid on this page),
          then the breadcrumb bar as its own plain strip. */}
      <div className="h-[84px] lg:h-[117px]" />
      <div className="border-b border-ink/10 bg-cream">
        <div className="mx-auto flex min-h-[46px] max-w-7xl items-center px-6 lg:px-10">
          <Breadcrumbs
            items={[
              { label: t("nav.home"), href: "/" },
              { label: t("nav.destinations"), href: "/destinations" },
              { label: name },
            ]}
          />
        </div>
      </div>

      {/* Hero -- kept compact so the actual content starts sooner; the
          photo/video is a frame for the page, not the page itself. */}
      <section className={`relative flex h-[38vh] max-h-[420px] min-h-[300px] items-end overflow-hidden ${destination.gradient}`}>
        {destination.video && (
          <video
            ref={videoRef}
            className="absolute inset-0 z-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            poster={destination.videoPoster}
            webkit-playsinline="true"
          >
            <source src={destination.video} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <div data-hero-text className="relative mx-auto w-full max-w-5xl px-6 pb-8 pt-6 text-center lg:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/75">
            {t("destinationDetail.tag")}
          </p>
          <h1 className="font-serif mt-3 text-4xl uppercase tracking-wide text-white sm:text-5xl">
            {name}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-balance text-white/85">
            {pick(destination.tagline, locale)}
          </p>
        </div>
      </section>

      {/* Intro + facts */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center lg:px-10">
        {destination.intro.map((p, i) => (
          <p key={i} className="mt-5 leading-relaxed text-ink/70 first:mt-0">
            {pick(p, locale)}
          </p>
        ))}

        <div className="mx-auto mt-12 max-w-2xl border-t border-ink/10 pt-10">
          <h2 className="text-xs uppercase tracking-[0.3em] text-terracotta">
            {t("destinationDetail.goodToKnow")}
          </h2>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 text-center sm:grid-cols-4">
            {destination.facts.map((fact, i) => (
              <div key={i}>
                <dt className="text-[10px] uppercase tracking-[0.15em] text-terracotta/80">
                  {pick(fact.label, locale)}
                </dt>
                <dd className="font-serif mt-2 text-base text-ink">{pick(fact.value, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Country map + stats (Vietnam only) */}
      {destination.mapStats && destination.mapImage && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              {t("destinationDetail.tag")}
            </p>
            <h2 className="font-serif mt-3 text-3xl text-ink">
              {t("destinationDetail.mapHeading")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink/70">
              {t("destinationDetail.mapBody")}
            </p>

            <div className="mx-auto mt-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-ink/10">
              <Image
                src={destination.mapImage}
                alt={t("destinationDetail.mapHeading")}
                width={2000}
                height={1644}
                className="h-auto w-full"
              />
            </div>

            <div className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-ink/10 pt-8">
              {destination.mapStats.map((stat, i) => (
                <div key={i}>
                  <p className="font-serif text-3xl text-terracotta">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-ink/50">
                    {pick(stat.label, locale)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Top spots overview (destinations that carry one) */}
      {destination.spots && destination.spots.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              {t("destinationDetail.topSpots")}
            </p>
            <h2 className="font-serif mt-3 text-3xl text-ink">
              {t("destinationDetail.topSpotsHeading").replace("{name}", name)}
            </h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {destination.spots.map((group, gi) => (
              <div key={gi}>
                <h3 className="border-b border-ink/10 pb-3 text-xs uppercase tracking-[0.25em] text-terracotta">
                  {pick(group.region, locale)}
                </h3>
                <ul className="mt-5 space-y-6">
                  {group.items.map((item, ii) => (
                    <li key={ii}>
                      <p className="font-serif text-lg text-ink">{pick(item.name, locale)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink/65">
                        {pick(item.text, locale)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Region locator */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
            {t("destinationDetail.whereItSits")}
          </p>
          <h2 className="font-serif mt-3 text-2xl text-ink">
            {pick(destination.neighborsLabel, locale)}
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-6">
            <div className="flex flex-col items-center gap-2">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-terracotta text-sm font-medium text-white shadow-md sm:h-24 sm:w-24">
                {name}
              </span>
            </div>

            {destination.neighbors.map((n, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-px w-8 bg-ink/20 sm:w-12" />
                <div className="flex flex-col items-center gap-2">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 bg-white text-xs text-ink/70 sm:h-16 sm:w-16">
                    {pick(n, locale)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No published tours, but a transport-only service */}
      {destinationTours.length === 0 && destination.transport && (
        <section className="mx-auto max-w-3xl px-6 py-20 lg:px-10">
          <div className="rounded-2xl border border-ink/10 bg-white p-8 sm:p-12">
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              {t("destinationDetail.transportTag")}
            </p>
            <h2 className="font-serif mt-3 text-3xl text-ink">
              {pick(destination.transport.title, locale)}
            </h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              {pick(destination.transport.body, locale)}
            </p>
            <ul className="mt-6 space-y-3">
              {destination.transport.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-ink/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                  <span>{pick(item, locale)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
              <p className="text-sm uppercase tracking-widest text-ink/60">
                {t("destinationDetail.transportPrice")}:{" "}
                <span className="font-serif text-lg normal-case tracking-normal text-ink">
                  {pick(destination.transport.price, locale)}
                </span>
              </p>
              <Link
                href={`/contact?tour=${encodeURIComponent(pick(destination.transport.title, locale))}`}
                className="rounded-full bg-terracotta px-6 py-3 text-sm uppercase tracking-widest text-white hover:bg-terracotta-dark"
              >
                {t("destinationDetail.transportCta")}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Tours in this destination */}
      {!(destinationTours.length === 0 && destination.transport) && (
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta">
              {t("destinationDetail.trips")}
            </p>
            <h2 className="font-serif mt-3 text-3xl text-ink">
              {name} {t("destinationDetail.itineraries")}
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm uppercase tracking-widest text-ink underline decoration-terracotta underline-offset-8 hover:text-terracotta"
          >
            {t("services.viewAllTours")}
          </Link>
        </div>

        {/* Travel Style + Duration finder, so travelers can narrow the list
            straight to a fitting itinerary rather than scanning every card. */}
        {availableStyleKeys.length > 0 && (
          <TourStyleFinder country={destination.slug} availableStyleKeys={availableStyleKeys} />
        )}

        {hasBothGroups && (
          <div className="mt-10 flex flex-wrap gap-3" role="tablist">
            {(
              [
                { key: "multi", label: t("destinationDetail.multiDayTours"), count: multiDay.length },
                { key: "day", label: t("destinationDetail.dayTrips"), count: dayTrips.length },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={view === tab.key}
                onClick={() => {
                  setView(tab.key);
                  setShowAll(false);
                }}
                className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${
                  view === tab.key
                    ? "border-ink bg-ink text-white"
                    : "border-ink/20 bg-white text-ink/70 hover:border-ink/50"
                }`}
              >
                {tab.label} <span className="opacity-60">({tab.count})</span>
              </button>
            ))}
          </div>
        )}

        {destinationTours.length > 0 ? (
          <>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visibleTours.map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </div>
            {activeTours.length > INITIAL_COUNT && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="rounded-full border border-ink px-7 py-3 text-sm uppercase tracking-widest text-ink hover:bg-ink hover:text-white"
                >
                  {showAll
                    ? t("destinationDetail.showFewer")
                    : t("destinationDetail.showAll").replace("{n}", String(activeTours.length))}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-ink/10 bg-white p-10 text-center">
            <h3 className="font-serif text-xl text-ink">
              {t("destinationDetail.noPackageHeading")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {t("destinationDetail.noPackageBody").replace("{name}", name)}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-terracotta px-6 py-3 text-sm uppercase tracking-widest text-white hover:bg-terracotta-dark"
            >
              {t("destinationDetail.requestCustom")}
            </Link>
          </div>
        )}
      </section>
      )}

      {/* CTA */}
      <section className="bg-ink">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center text-white lg:px-10">
          <h2 className="font-serif text-balance text-3xl sm:text-4xl">
            {t("destinationDetail.ctaHeading")}
          </h2>
          <p className="mt-4 text-balance text-white/85">
            {t("destinationDetail.ctaBody").replace("{name}", name)}
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-block rounded-full bg-white px-8 py-3 text-sm uppercase tracking-widest text-ink hover:bg-cream"
          >
            {t("destinationDetail.ctaButton")}
          </Link>
        </div>
      </section>
    </div>
  );
}
