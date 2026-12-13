export interface ProcessVideo {
  id: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
};

export type ProductCategory = "gur" | "achar" | "semai" | "noodles" | "kumro-bori";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  status?: "active" | "archived";
  unit: string;
  image: string;
  inStock: boolean;
  category: ProductCategory;
  shortNote?: string;
}