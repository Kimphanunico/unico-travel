"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { getConsent, saveConsent } from "@/lib/consent";

const copy = {
  en: {
    body:
      "We use cookies and similar storage to keep this site working, remember your language and, with your permission, measure how the site is used so we can improve it. Choose \"Cookie Settings\" to pick what you are okay with.",
    accept: "I'm OK With Cookies",
    settings: "Cookie Settings",
    close: "Close",
    title: "Cookie settings",
    essentialTitle: "Essential",
    essentialText: "Keeps the site working and remembers your language. Always on.",
    analyticsTitle: "Analytics",
    analyticsText: "Helps us see which pages are useful so we can improve them.",
    save: "Save my choices",
    reject: "Only essential",
    back: "Back",
  },
  vi: {
    body:
      "Chúng tôi dùng cookie và bộ nhớ trình duyệt tương tự để website hoạt động, ghi nhớ ngôn ngữ của bạn và, khi bạn đồng ý, đo lường cách website được sử dụng để cải thiện. Chọn \"Cài đặt cookie\" để tự chọn loại bạn đồng ý.",
    accept: "Tôi đồng ý cookie",
    settings: "Cài đặt cookie",
    close: "Đóng",
    title: "Cài đặt cookie",
    essentialTitle: "Cần thiết",
    essentialText: "Giúp website hoạt động và ghi nhớ ngôn ngữ của bạn. Luôn bật.",
    analyticsTitle: "Phân tích",
    analyticsText: "Giúp chúng tôi biết trang nào hữu ích để cải thiện.",
    save: "Lưu lựa chọn",
    reject: "Chỉ cookie cần thiết",
    back: "Quay lại",
  },
} as const;

export default function CookieConsent() {
  const { locale } = useLanguage();
  const c = copy[locale];
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  // Show the banner only if the visitor has not chosen yet.
  useEffect(() => {
    if (getConsent()) return;
    const id = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (!open) return null;

  const finish = (allowAnalytics: boolean) => {
    saveConsent(allowAnalytics);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={c.title}
      className="fixed inset-x-3 bottom-3 z-[70] max-w-[26rem] rounded-3xl bg-white p-5 text-ink shadow-[0_18px_60px_-12px_rgba(20,19,18,0.35)] ring-1 ring-ink/5 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:p-6"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label={c.close}
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-sand/60 text-ink/70 transition hover:bg-sand"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M2 2l8 8M10 2l-8 8" />
        </svg>
      </button>

      {!showSettings ? (
        <>
          <p className="pr-6 text-[13.5px] leading-relaxed text-ink/80">{c.body}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => finish(true)}
              className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
            >
              {c.accept}
            </button>
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40"
            >
              {c.settings}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="pr-6 text-sm font-semibold">{c.title}</p>
          <div className="mt-3 space-y-3">
            <div className="rounded-2xl bg-cream px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13.5px] font-semibold">{c.essentialTitle}</span>
                <span className="h-5 w-9 rounded-full bg-terracotta/60 p-0.5" aria-hidden>
                  <span className="block h-4 w-4 translate-x-4 rounded-full bg-white" />
                </span>
              </div>
              <p className="mt-1 text-[12.5px] leading-snug text-ink/65">{c.essentialText}</p>
            </div>
            <div className="rounded-2xl bg-cream px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13.5px] font-semibold">{c.analyticsTitle}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analytics}
                  aria-label={c.analyticsTitle}
                  onClick={() => setAnalytics((v) => !v)}
                  className={`h-5 w-9 rounded-full p-0.5 transition ${analytics ? "bg-terracotta" : "bg-ink/20"}`}
                >
                  <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${analytics ? "translate-x-4" : ""}`} />
                </button>
              </div>
              <p className="mt-1 text-[12.5px] leading-snug text-ink/65">{c.analyticsText}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => finish(analytics)}
              className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
            >
              {c.save}
            </button>
            <button
              type="button"
              onClick={() => finish(false)}
              className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40"
            >
              {c.reject}
            </button>
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="px-2 py-2.5 text-sm font-medium text-ink/60 underline-offset-4 hover:underline"
            >
              {c.back}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
