export type ShowIconName = "mentalism" | "bar" | "cards" | "corporate";

export interface Show {
  id: string;
  slug: string;
  number: string;
  label: string;
  title: string;
  icon: ShowIconName;
  image: string;
  imageAlt: string;
  shortDescription: string;
  longDescription: string[];
  idealFor: string;
}

export interface Review {
  id: string;
  author: string;
  initial: string;
  date: string;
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
  googleReviewsUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  defaultWhatsAppMessage: string;
}
