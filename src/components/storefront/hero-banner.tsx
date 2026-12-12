import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function HeroBanner() {
  return (
    <section className="border-b border-border bg-muted">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 md:py-16 lg:py-20">
        {/* Left Copy */}
        <div className="space-y-5 md:col-span-6 lg:col-span-5">
          <Badge variant="outline" className="h-6">
            New Season Essentials
          </Badge>

          <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-foreground md:text-[40px] lg:text-[48px]">
            Everyday essentials crafted for lasting comfort.
          </h1>

          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground md:text-[17px]">
            Thoughtfully designed apparel and daily goods with nationwide Cash on
            Delivery across Bangladesh.
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <Button
              render={<Link href="/collections/all" />}
              size="lg"
              className="h-12 rounded-[8px] px-6"
              nativeButton={false}
            >
              Shop Collection
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/collections/best-sellers" />}
              variant="outline"
              size="lg"
              className="h-12 rounded-[8px] bg-background px-6"
            >
              Explore Best Sellers
            </Button>
          </div>
        </div>

        {/* Right Hero Product Visual */}
        <div className="md:col-span-6 lg:col-span-7">
          <Card className="relative aspect-[4/3] w-full rounded-2xl py-0">
            <Image
              src="/images/hero-product.jpg"
              alt="Featured seasonal collection"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
