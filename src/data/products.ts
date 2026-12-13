import { Product, ProductCategory } from "@/types/storefront";

export const GUR_PRODUCTS: Product[] = [
  {
    id: "foil-gur",
    slug: "foil-gur",
    name: "ফয়েল গুড়",
    price: 400,
    unit: "কেজি",
    image: "/images/patali-catagory.jpg",
    inStock: true,
    category: "gur",
  },
  {
    id: "chocolate-gur",
    slug: "chocolate-gur",
    name: "চকলেট গুড়",
    price: 450,
    unit: "কেজি",
    image: "/images/thumb-vid-3.png",
    inStock: true,
    category: "gur",
  },
  {
    id: "badam-mosla-gur",
    slug: "badam-mosla-gur",
    name: "বাদাম মসলা গুড়",
    price: 400,
    unit: "কেজি",
    image: "/images/badam-gur.jpg",
    inStock: true,
    category: "gur",
  },
  {
    id: "gol-khuri-gur",
    slug: "gol-khuri-gur",
    name: "গোল খুরি গুড়",
    price: 400,
    unit: "কেজি",
    image: "/images/golkhuri-gur.jpg",
    inStock: true,
    category: "gur",
  },
  {
    id: "jhola-gur",
    slug: "jhola-gur",
    name: "ঝোলা গুড়",
    price: 350,
    unit: "কেজি",
    image: "/images/jholagur-catagory.jpg",
    inStock: true,
    category: "gur",
  },
  {
    id: "dana-gur",
    slug: "dana-gur",
    name: "দানা গুড়",
    price: 350,
    unit: "কেজি",
    image: "/images/danadar.jpg",
    inStock: true,
    category: "gur",
  },
];

export const HOMEMADE_PRODUCTS: Product[] = [
  {
    id: "amer-achar",
    slug: "amer-achar",
    name: "আমের আচার",
    price: 300,
    unit: "জার",
    image: "/images/amer-achar.jpg",
    inStock: true,
    category: "achar",
  },
  {
    id: "amsotto",
    slug: "amsotto",
    name: "আমসত্ত্ব",
    price: 350,
    unit: "প্যাকেট",
    image: "/images/amsotto.jpg",
    inStock: true,
    category: "achar",
  },
  {
    id: "rosuner-achar",
    slug: "rosuner-achar",
    name: "রসুনের আচার",
    price: 300,
    unit: "জার",
    image: "/images/hero-achar.jpg",
    inStock: true,
    category: "achar",
  },
  {
    id: "gorur-mangser-achar",
    slug: "gorur-mangser-achar",
    name: "গরুর মাংসের আচার",
    price: 500,
    unit: "জার",
    image: "/images/gorur-mangser-achar.jpg",
    inStock: true,
    category: "achar",
  },
  {
    id: "tetuler-achar",
    slug: "tetuler-achar",
    name: "তেঁতুল আচার",
    price: 250,
    unit: "জার",
    image: "/images/tetuler-achar.png",
    inStock: true,
    category: "achar",
  },
  // {
  //   id: "amrar-achar",
  //   slug: "amrar-achar",
  //   name: "আমড়া আচার",
  //   status: "archived",
  //   price: 250,
  //   unit: "জার",
  //   image: "/images/amrar-achar.jpg",
  //   inStock: true,
  //   category: "achar",
  // },
  {
    id: "jolpai-achar",
    slug: "jolpai-achar",
    name: "জলপাই আচার",
    price: 250,
    unit: "জার",
    image: "/images/jolpai-achar.jpg",
    inStock: true,
    category: "achar",
  },
  {
    id: "chaltar-achar",
    slug: "chaltar-achar",
    name: "চালতার আচার",
    price: 250,
    unit: "জার",
    image: "/images/chaltar-achar.jpg",
    inStock: true,
    category: "achar",
  },
  // {
  //   id: "tetul-morich-mix-achar",
  //   slug: "tetul-morich-mix-achar",
  //   name: "তেঁতুল মরিচ মিক্স আচার",
  //   price: 280,
  //   status: "archived",
  //   unit: "জার",
  //   image: "/images/tetul-morich-mix-achar.jpg",
  //   inStock: true,
  //   category: "achar",
  // },
  {
    id: "hate-kata-semai",
    slug: "hate-kata-semai",
    name: "হাতে কাটা সেমাই",
    status: "archived",
    price: 200,
    unit: "প্যাকেট",
    image: "/images/hate-kata-semai.jpg",
    inStock: true,
    category: "semai",
  },
  {
    id: "homemade-noodles",
    slug: "homemade-noodles",
    name: "হোমমেড নুডুলস",
    price: 180,
    unit: "প্যাকেট",
    image: "/images/noodles.jpg",
    inStock: true,
    category: "noodles",
  },
  {
    id: "kumro-bori",
    slug: "kumro-bori",
    name: "মাশকালাই ডালের কুমড়োবড়ি",
    price: 700,
    unit: "কেজি",
    image: "/images/kumro-bori.jpg",
    inStock: true,
    category: "kumro-bori",
  },
];

export const ALL_PRODUCTS: Product[] = [...GUR_PRODUCTS, ...HOMEMADE_PRODUCTS];

export interface CategoryFilterOption {
  value: "all" | ProductCategory;
  label: string;
}

export const CATEGORY_FILTERS: CategoryFilterOption[] = [
  { value: "all", label: "সব পণ্য" },
  { value: "gur", label: "খেজুরের গুড়" },
  { value: "achar", label: "আচার ও আমসত্ত্ব" },
  { value: "kumro-bori", label: "কুমড়োবড়ি" },
  { value: "noodles", label: "নুডুলস" },
  { value: "semai", label: "সেমাই" },
];

export function getProductsByCategory(
  category: "all" | ProductCategory
): Product[] {
  if (category === "all") return ALL_PRODUCTS;
  return ALL_PRODUCTS.filter((item) => item.category === category);
}
