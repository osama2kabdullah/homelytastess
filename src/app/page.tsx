import { SectionHeading } from "@/components/shared/section-heading";
import { StorefrontHero } from "@/components/storefront/storefront-hero";
import { ProductGrid } from "@/components/storefront/product-grid";
import { AuthenticProofSection } from "@/components/storefront/authentic-proof-section";
import { Product } from "@/types/storefront";
import { GurVideos } from "@/components/storefront/gur-videos";
import { ReviewScreenshotsSection } from "@/components/storefront/review-screenshots-section";

const GUR_PRODUCTS: Product[] = [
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

const HOMEMADE_PRODUCTS: Product[] = [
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
  {
    id: "amrar-achar",
    slug: "amrar-achar",
    name: "আমড়া আচার",
    status: "archived",
    price: 250,
    unit: "জার",
    image: "/images/amrar-achar.jpg",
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
  {
    id: "tetul-morich-mix-achar",
    slug: "tetul-morich-mix-achar",
    name: "তেঁতুল মরিচ মিক্স আচার",
    price: 280,
    status: "archived",
    unit: "জার",
    image: "/images/tetul-morich-mix-achar.jpg",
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
    inStock: true,
    category: "sem ai",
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

export default function HomePage() {
  const homeMadeProducts = HOMEMADE_PRODUCTS.filter((product) => product.status !== "archived");

  const gurProducts = GUR_PRODUCTS.filter(
    (product) => product.status !== "archived"
  );
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StorefrontHero />

        <section id="winter-gur" className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 sm:py-12 md:py-16">
          <SectionHeading
          title="শুধুমাত্র খেজুরের রস দিয়ে তৈরী করছি ৬ রকম গুড়"
        />
        <GurVideos />
        <ProductGrid products={gurProducts} />
      </section>

      <section
        id="all-products"
        className="mx-auto max-w-[1320px] border-t border-border px-4 py-12 sm:px-6 md:py-16"
      >
        <SectionHeading
          title="হোমমেড পন্যসমূহ"
        />
        <ProductGrid products={homeMadeProducts} />
      </section>

      <ReviewScreenshotsSection />

      <AuthenticProofSection />
    </main>
  );
}
