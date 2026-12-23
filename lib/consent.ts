// Cookie / storage consent, saved in the visitor's browser (localStorage).
// "essential" covers what the site needs to work (for example remembering the
// chosen language) and is always on. "analytics" is optional and off until the
// visitor agrees. No analytics tool is installed yet: when one is added, load
// it only after `getConsent()?.analytics` is true, and listen for
// CONSENT_EVENT to start it if the visitor agrees later.

export const CONSENT_KEY = "unico-cookie-consent";
export const CONSENT_EVENT = "unico-consent-change";

export interface Consent {
  essential: true;
  analytics: boolean;
  savedAt: string;
}

export function getConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent>;
    if (typeof parsed.analytics !== "boolean") return null;
    return { essential: true, analytics: parsed.analytics, savedAt: String(parsed.savedAt ?? "") };
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean): void {
  const value: Consent = { essential: true, analytics, savedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private mode); the choice then lasts for this visit only.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}
