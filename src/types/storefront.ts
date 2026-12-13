export interface ProcessVideo {
  id: string;
  thumbnail: string;
  facebookUrl: string;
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
  facebookUrl: string;
  thumbnail: string;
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
  facebookVideos?: ProductVideoItem[];
  inStock: boolean;
  category: ProductCategory;
  shortNote?: string;
  reviews?: string[];
  badge?: ProductBadgeType;
}
