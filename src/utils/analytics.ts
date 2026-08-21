

export function trackEvent(event: string, data?: Record<string, unknown>): void {
  if (typeof window !== "undefined" && window.umami) {
    window.umami.track(event, data);
  }
}

export function trackEventWithContext(
  name: string,
  data?: Record<string, unknown>
): void {
  if (typeof window !== "undefined" && window.umami) {
    window.umami.track((props) => ({
      ...props,
      name,
      data,
      url: window.location.pathname,
    }));
  }
}

export function trackSectionView(
  sectionName: string,
  category?: string
): void {
  trackEventWithContext(`view_${sectionName}`, category ? { category } : undefined);
}

export function trackCTA(action: string, channel: string): void {
  trackEvent(`clic_cta_${action}`, { channel });
}

export function trackSocialClick(network: string): void {
  trackEvent("social_click", { network });
}

export function trackFooterClick(item: string): void {
  trackEvent(`footer_${item}_click`);
}

export function trackLanguageChange(from: string, to: string): void {
  trackEvent("change_language", { from, to });
}

export function trackThemeChange(theme: string, previousTheme: string): void {
  trackEvent("change_theme", { theme, previousTheme });
}

export function trackOfferInteraction(action: "view" | "close" | "copy", code?: string): void {
  trackEvent(`offer_${action}`, code ? { code } : undefined);
}

export function trackWhatsAppClick(location: "sticky" | "contact" | "social"): void {
  trackEvent("whatsapp_click", { location });
}
