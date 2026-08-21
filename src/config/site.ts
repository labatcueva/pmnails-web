

export const SITE_CONFIG = {

  contact: {
    phone: "34624774716",
    email: "info@pmnails.com",
    whatsapp: "https://wa.me/34624774716",
  },

  social: {
    instagram: "https://www.instagram.com/paulam.nailstudio/",
    tiktok: "https://www.tiktok.com/@paulam.nailstudio",
    facebook: "https://www.facebook.com/share/1ZofL7Q3nR/",
  },

  analytics: {
    umamiHost: "https://umami.pmnails.com",
    websiteId: "ec1b8b92-1cc8-46b0-9b97-cca3b7518bf2",
  },

  seo: {
    siteName: "Paula Muñoz Nails",
    siteUrl: "https://pmnails.com",
    defaultLocale: "es",
    locales: ["es", "en"] as const,
  },

  hours: {
    weekday: "10:00 - 20:00",
    weekend: "11:00 - 19:00",
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
export type Locale = (typeof SITE_CONFIG.seo.locales)[number];
