/** Returns the active non-English Google Translate code from the googtrans cookie, or null. */
export function getActiveTranslateLang(): string | null {
  if (typeof document === "undefined") return null;
  try {
    const match = decodeURIComponent(document.cookie).match(/googtrans=\/en\/([a-z]{2})/);
    const code = match ? match[1] : null;
    return code && code !== "en" ? code : null;
  } catch {
    return null;
  }
}

/** Re-triggers Google Translate on newly mounted React DOM nodes (SPA navigation / async data). */
export function reapplyGoogleTranslate() {
  const code = getActiveTranslateLang();
  if (!code) return;
  const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
  if (!select) return;
  select.value = code;
  select.dispatchEvent(new Event("change"));
}
