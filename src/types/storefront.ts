export interface ProcessVideo {
  id: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
}

export type ProductCategory = "gur" | "achar" | "semai" | "noodles" | "kumro-bori";

export type ProductBadgeType =
  | "best-seller"
  | "winter-special"
  | "popular"
  | "pitha-best"
  | "out-of-stock";

export interface ProductVideoItem {
  id: string;
  youtubeId: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  status?: "active" | "archived";
  unit: string;
  image: string;
  gallery?: string[];
  youtubeVideos?: ProductVideoItem[];
  inStock: boolean;
  category: ProductCategory;
  shortNote?: string;
  reviews?: string[];
  badge?: ProductBadgeType;
}
