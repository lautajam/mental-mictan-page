export type ShowIconName = "mentalism" | "bar" | "cards" | "corporate";

export interface Show {
  id: string;
  slug: string;
  number: string;
  label: string;
  title: string;
  icon: ShowIconName;
  shortDescription: string;
  longDescription: string[];
  idealFor: string;
}

export interface Review {
  id: string;
  author: string;
  photo?: string;
  rating: number;
  text: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface SiteConfig {
  whatsappNumber: string;
  siteName: string;
  siteUrl: string;
  googleReviewsUrl: string;
  zoneWhatsAppMessage: string;
  email: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  defaultWhatsAppMessage: string;
  showsWhatsAppMessage: string;
  showHireWhatsAppMessage: string;
  contactFormWhatsAppMessage: string;
}
