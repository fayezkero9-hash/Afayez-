export type Language = 'en' | 'ar';
export type BranchId = 'zamalek' | 'mountain-view';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface BranchInfo {
  id: BranchId;
  name: LocalizedText;
  shortName: LocalizedText;
  address: LocalizedText;
  phone: string | null;
  whatsappPhone: string | null;
  hours: LocalizedText;
  googleMapsUrl: string;
  directionsUrl: string;
  embedMapUrl: string;
  tagline: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  heroImageKey: string;
  cardImageKey: string;
  galleryImageKeys: string[];
}

export interface MediaAsset {
  key: string;
  url?: string;
  alt: LocalizedText;
  eyebrow?: LocalizedText;
  motif: 'dining' | 'coastal' | 'floral' | 'zamalek' | 'mountain-view' | 'beverage' | 'music' | 'culinary';
  palette: 'plum' | 'cream' | 'sage' | 'gold';
  isOfficial: boolean;
  replaceNote?: string;
}

export interface MenuCategory {
  id: string;
  name: LocalizedText;
  group: 'morning' | 'savory' | 'sweets' | 'beverages';
  branches: BranchId[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description?: LocalizedText;
  priceEgp?: number;
  priceVerified: boolean;
  isSignature?: boolean;
  sourceNote?: string;
  imageKey: string;
  branches: BranchId[];
}

export interface CustomerReview {
  id: string;
  author: string;
  text: string;
  language: 'en' | 'ar';
  rating?: number;
  source: string;
  branch?: BranchId | 'general';
}

export type GalleryCategory =
  | 'all'
  | 'food'
  | 'drinks'
  | 'zamalek'
  | 'mountain-view'
  | 'interiors'
  | 'celebrations'
  | 'atmosphere';

export interface GalleryItem {
  id: string;
  mediaKey: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: LocalizedText;
  caption: LocalizedText;
}
