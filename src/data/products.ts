import { Product, ProductCategory } from "@/types/storefront";

export const GUR_PRODUCTS: Product[] = [
  {
    id: "foil-gur",
    slug: "foil-gur",
    name: "ফয়েল গুড়",
    price: 400,
    unit: "কেজি",
    image: "/images/patali-catagory.jpg",
    gallery: [
      "/images/patali-catagory.jpg",
      "/images/golkhuri-gur.jpg",
      "/images/badam-gur.jpg",
      "/images/danadar.jpg",
    ],
    youtubeVideos: [
      {
        id: "foil-gur-vid-1",
        youtubeId: "/videos/gallery-reels/reel-1.mp4",
        title: "ফয়েল গুড় তৈরি ও প্যাকিংয়ের দৃশ্য",
      },
      {
        id: "foil-gur-vid-2",
        youtubeId: "/videos/vid-1.mp4",
        title: "খেজুরের গুড়ের প্রিভিউ ভিডিও",
      },
    ],
    reviews: [
      "/images/reviews/review-01.jpg",
      "/images/reviews/review-02.jpg",
      "/images/reviews/review-03.jpg",
      "/images/reviews/review-04.jpg",
      "/images/reviews/review-05.jpg",
      "/images/reviews/review-06.jpg",
      "/images/reviews/review-07.jpg",
      "/images/reviews/review-08.jpg",
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-12.jpg",
    ],
    shortNote:
      "রাজশাহীর তাজা খেজুরের রস জ্বাল দিয়ে তৈরি নরম ও সুগন্ধি পাটালি, ফয়েল প্যাকে সতেজ থাকে দীর্ঘদিন।",
    inStock: true,
    category: "gur",
    badge: "best-seller",
  },
  {
    id: "chocolate-gur",
    slug: "chocolate-gur",
    name: "চকলেট গুড়",
    price: 450,
    unit: "কেজি",
    image: "/images/thumb-vid-3.png",
    gallery: [
      "/images/thumb-vid-3.png",
      "/images/patali-catagory.jpg",
      "/images/jholagur-catagory.jpg",
      "/images/hero-gur.jpg",
    ],
    youtubeVideos: [
      {
        id: "chocolate-gur-vid-1",
        youtubeId: "/videos/gallery-reels/reel-3.mp4",
        title: "ঘন ও মোলায়েম চকলেট গুড়ের টেক্সচার",
      },
    ],
    reviews: [
      "/images/reviews/review-03.jpg",
      "/images/reviews/review-04.jpg",
      "/images/reviews/review-05.jpg",
      "/images/reviews/review-06.jpg",
      "/images/reviews/review-07.jpg",
      "/images/reviews/review-08.jpg",
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-12.jpg",
    ],
    shortNote:
      "বাচ্চা ও বড়দের ভীষণ পছন্দের বিশেষ ঘন ও মোলায়েম খেজুরের গুড়—কোনো বাড়তি চিনি ছাড়া প্রস্তুত।",
    inStock: true,
    category: "gur",
    badge: "winter-special",
  },
  {
    id: "badam-mosla-gur",
    slug: "badam-mosla-gur",
    name: "বাদাম মসলা গুড়",
    price: 400,
    unit: "কেজি",
    image: "/images/badam-gur.jpg",
    gallery: [
      "/images/badam-gur.jpg",
      "/images/golkhuri-gur.jpg",
      "/images/patali-catagory.jpg",
    ],
    youtubeVideos: [
      {
        id: "badam-mosla-gur-vid-1",
        youtubeId: "/videos/gallery-reels/reel-5.mp4",
        title: "বাদাম মসলা গুড় প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-05.jpg",
      "/images/reviews/review-06.jpg",
      "/images/reviews/review-07.jpg",
      "/images/reviews/review-08.jpg",
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-12.jpg",
    ],
    shortNote:
      "দেশি ভাজা বাদাম ও প্রাকৃতিক মসলায় তৈরি পুষ্টিকর ও মুখরোচক শীতের বিশেষ পাটালি।",
    inStock: true,
    category: "gur",
    badge: "popular",
  },
  {
    id: "gol-khuri-gur",
    slug: "gol-khuri-gur",
    name: "গোল খুরি গুড়",
    price: 400,
    unit: "কেজি",
    image: "/images/golkhuri-gur.jpg",
    gallery: [
      "/images/golkhuri-gur.jpg",
      "/images/patali-catagory.jpg",
      "/images/danadar.jpg",
    ],
    youtubeVideos: [
      {
        id: "gol-khuri-gur-vid-1",
        youtubeId: "/videos/vid-2.mp4",
        title: "গোল খুরি গুড় প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-01.jpg",
      "/images/reviews/review-02.jpg",
      "/images/reviews/review-06.jpg",
      "/images/reviews/review-07.jpg",
      "/images/reviews/review-08.jpg",
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-12.jpg",
      "/images/reviews/review-13.jpg",
    ],
    shortNote:
      "ঐতিহ্যবাহী মাটির খুরিতে জমানো খাঁটি খেজুর রসের আসল স্বাদের পাটালি।",
    inStock: true,
    category: "gur",
  },
  {
    id: "jhola-gur",
    slug: "jhola-gur",
    name: "ঝোলা গুড়",
    price: 350,
    unit: "কেজি",
    image: "/images/jholagur-catagory.jpg",
    gallery: [
      "/images/jholagur-catagory.jpg",
      "/images/danadar.jpg",
      "/images/hero-gur.jpg",
    ],
    youtubeVideos: [
      {
        id: "jhola-gur-vid-1",
        youtubeId: "/videos/gallery-reels/reel-7.mp4",
        title: "ঝোলা গুড় প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-02.jpg",
      "/images/reviews/review-04.jpg",
      "/images/reviews/review-08.jpg",
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-12.jpg",
      "/images/reviews/review-14.jpg",
    ],
    shortNote:
      "ভাপা ও চিতই পিঠা, পায়েস কিংবা গরম রুটির সাথে খাওয়ার জন্য তাজা তরল গুড়।",
    inStock: true,
    category: "gur",
    badge: "pitha-best",
  },
  {
    id: "dana-gur",
    slug: "dana-gur",
    name: "দানা গুড়",
    price: 350,
    unit: "কেজি",
    image: "/images/danadar.jpg",
    gallery: [
      "/images/danadar.jpg",
      "/images/jholagur-catagory.jpg",
      "/images/golkhuri-gur.jpg",
    ],
    youtubeVideos: [
      {
        id: "dana-gur-vid-1",
        youtubeId: "/videos/gallery-reels/reel-9.mp4",
        title: "দানা গুড় প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-01.jpg",
      "/images/reviews/review-03.jpg",
      "/images/reviews/review-07.jpg",
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-13.jpg",
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-16.jpg",
    ],
    shortNote:
      "সকালের মুড়ি, চিড়া বা দুধ-ভাতের সাথে খাওয়ার জন্য খাঁটি ঝরঝরে দানাদার গুড়।",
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
    gallery: [
      "/images/amer-achar.jpg",
      "/images/hero-achar.jpg",
      "/images/amsotto.jpg",
      "/images/achar-catagory.jpg",
    ],
    youtubeVideos: [
      {
        id: "amer-achar-vid-1",
        youtubeId: "/videos/gallery-reels/reel-11.mp4",
        title: "আমের আচার প্রিভিউ",
      },
      {
        id: "amer-achar-vid-2",
        youtubeId: "/videos/vid-3.mp4",
        title: "ঘরোয়া আচার তৈরির দৃশ্য",
      },
    ],
    reviews: [
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-12.jpg",
      "/images/reviews/review-13.jpg",
      "/images/reviews/review-14.jpg",
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "খাঁটি সরিষার তেল ও ঘরোয়া মসলায় রোদে দিয়ে তৈরি রাজশাহীর আমের আচার।",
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
    gallery: [
      "/images/amsotto.jpg",
      "/images/amer-achar.jpg",
      "/images/achar-catagory.jpg",
    ],
    youtubeVideos: [
      {
        id: "amsotto-vid-1",
        youtubeId: "/videos/gallery-reels/reel-13.mp4",
        title: "আমসত্ত্ব প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-12.jpg",
      "/images/reviews/review-13.jpg",
      "/images/reviews/review-14.jpg",
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
    ],
    shortNote:
      "পাকা আমের খাঁটি পাল্প রোদে শুকিয়ে তৈরি টক-মিষ্টি ঘরোয়া আমসত্ত্ব।",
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
    gallery: [
      "/images/hero-achar.jpg",
      "/images/jolpai-achar.jpg",
      "/images/chaltar-achar.jpg",
    ],
    youtubeVideos: [
      {
        id: "rosuner-achar-vid-1",
        youtubeId: "/videos/gallery-reels/reel-15.mp4",
        title: "রসুনের আচার প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-13.jpg",
      "/images/reviews/review-14.jpg",
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "দেশি রসুনের কোয়া ও খাঁটি সরিষার তেলে তৈরি মুখরোচক ঘরোয়া আচার।",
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
    gallery: [
      "/images/gorur-mangser-achar.jpg",
      "/images/hero-achar.jpg",
      "/images/amer-achar.jpg",
    ],
    youtubeVideos: [
      {
        id: "gorur-mangser-achar-vid-1",
        youtubeId: "/videos/gallery-reels/reel-17.mp4",
        title: "গরুর মাংসের আচার প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-14.jpg",
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "খাঁটি সরিষার তেল ও বিশেষ ঘরোয়া মসলায় রান্না করা সুস্বাদু গরুর মাংসের আচার।",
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
    gallery: [
      "/images/tetuler-achar.png",
      "/images/jolpai-achar.jpg",
      "/images/chaltar-achar.jpg",
    ],
    youtubeVideos: [
      {
        id: "tetuler-achar-vid-1",
        youtubeId: "/videos/gallery-reels/reel-19.mp4",
        title: "তেঁতুল আচার প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "টক-ঝাল-মিষ্টি স্বাদের ঘরোয়া তেঁতুলের আচার, খিচুড়ি বা ভাতের সাথে দারুণ।",
    inStock: true,
    category: "achar",
  },
  {
    id: "jolpai-achar",
    slug: "jolpai-achar",
    name: "জলপাই আচার",
    price: 250,
    unit: "জার",
    image: "/images/jolpai-achar.jpg",
    gallery: [
      "/images/jolpai-achar.jpg",
      "/images/chaltar-achar.jpg",
      "/images/tetuler-achar.png",
    ],
    youtubeVideos: [
      {
        id: "jolpai-achar-vid-1",
        youtubeId: "/videos/gallery-reels/reel-21.mp4",
        title: "জলপাই আচার প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-11.jpg",
      "/images/reviews/review-13.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "বাছাইকৃত জলপাই ও খাঁটি সরিষার তেলে ঘরোয়াভাবে প্রস্তুত আচার।",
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
    gallery: [
      "/images/chaltar-achar.jpg",
      "/images/jolpai-achar.jpg",
      "/images/amer-achar.jpg",
    ],
    youtubeVideos: [
      {
        id: "chaltar-achar-vid-1",
        youtubeId: "/videos/gallery-reels/reel-2.mp4",
        title: "চালতার আচার প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-12.jpg",
      "/images/reviews/review-15.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "টক-মিষ্টি-ঝাল স্বাদের ঐতিহ্যবাহী ঘরোয়া চালতার আচার।",
    inStock: true,
    category: "achar",
  },
  {
    id: "hate-kata-semai",
    slug: "hate-kata-semai",
    name: "হাতে কাটা সেমাই",
    status: "archived",
    price: 200,
    unit: "প্যাকেট",
    image: "/images/hate-kata-semai.jpg",
    gallery: [
      "/images/hate-kata-semai.jpg",
      "/images/noodles.jpg",
    ],
    youtubeVideos: [
      {
        id: "hate-kata-semai-vid-1",
        youtubeId: "/videos/gallery-reels/reel-4.mp4",
        title: "হাতে কাটা সেমাই প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-09.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
    ],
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
    gallery: [
      "/images/noodles.jpg",
      "/images/alur-chips.jpg",
      "/images/hate-kata-semai.jpg",
    ],
    youtubeVideos: [
      {
        id: "homemade-noodles-vid-1",
        youtubeId: "/videos/gallery-reels/reel-6.mp4",
        title: "হোমমেড নুডুলস প্রিভিউ",
      },
    ],
    reviews: [
      "/images/reviews/review-08.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-17.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-19.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "কোনো টেস্টিং সল্ট বা ক্ষতিকর কেমিক্যাল ছাড়া ঘরোয়াভাবে তৈরি স্বাস্থ্যকর নুডুলস।",
    inStock: true,
    category: "noodles",
  },
  {
    id: "kumro-bori",
    slug: "kumro-bori",
    name: "মাশকালাই ডালের কুমড়োবড়ি",
    price: 700,
    unit: "কেজি",
    image: "/images/kumro-bori.jpg",
    gallery: [
      "/images/kumro-bori.jpg",
      "/images/hero-kumrabori.jpg",
      "/images/alur-chips.jpg",
    ],
    youtubeVideos: [
      {
        id: "kumro-bori-vid-1",
        youtubeId: "/videos/gallery-reels/reel-8.mp4",
        title: "পরিচ্ছন্ন রোদে শুকানো মাশকালাই ডালের কুমড়োবড়ি",
      },
    ],
    reviews: [
      "/images/reviews/review-01.jpg",
      "/images/reviews/review-04.jpg",
      "/images/reviews/review-07.jpg",
      "/images/reviews/review-10.jpg",
      "/images/reviews/review-13.jpg",
      "/images/reviews/review-16.jpg",
      "/images/reviews/review-18.jpg",
      "/images/reviews/review-20.jpg",
    ],
    shortNote:
      "খাঁটি মাশকালাই ডাল ও চালকুমড়ায় তৈরি এবং পরিষ্কার রোদে শুকানো ঘরোয়া কুমড়োবড়ি।",
    inStock: true,
    category: "kumro-bori",
    badge: "popular",
  },
];

// Excludes archived items automatically from active storefront grids
export const ALL_PRODUCTS: Product[] = [
  ...GUR_PRODUCTS,
  ...HOMEMADE_PRODUCTS,
].filter((item) => item.status !== "archived");

export interface CategoryFilterOption {
  value: "all" | ProductCategory;
  label: string;
}

export const CATEGORY_FILTERS: CategoryFilterOption[] = [
  { value: "all", label: "সব পণ্য" },
  { value: "gur", label: "খেজুরের গুড়" },
  { value: "achar", label: "আচার ও আমসত্ত্ব" },
  { value: "kumro-bori", label: "কুমড়োবড়ি" },
  { value: "noodles", label: "নুডুলস" },
  { value: "semai", label: "সেমাই" },
];

export function getProductsByCategory(
  category: "all" | ProductCategory
): Product[] {
  if (category === "all") return ALL_PRODUCTS;
  return ALL_PRODUCTS.filter((item) => item.category === category);
}