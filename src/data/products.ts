import type { ProductCategory } from "@/types/storefront";

export interface CategoryFilterOption {
  value: "all" | ProductCategory;
  label: string;
}

export const CATEGORY_FILTERS: CategoryFilterOption[] = [
  { value: "all", label: "All products" },
  { value: "gur", label: "খেজুরের গুড়" },
  { value: "achar", label: "আচার ও আমসত্ত্ব" },
  { value: "kumro-bori", label: "কুমড়োবড়ি" },
  { value: "noodles", label: "নুডুলস" },
  { value: "semai", label: "সেমাই" },
];
