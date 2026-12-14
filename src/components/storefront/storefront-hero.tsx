import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroImageSlider } from "./hero-image-slider";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const HERO_COLLECTIONS = [
	{
		label: "আচার",
		image: "/images/achar-catagory.jpg",
		href: "/products/all?category=achar",
	},
	{
		label: "কুমড়োবড়ি ",
		image: "/images/kumro-bori.jpg",
		href: "/products/all?category=kumro-bori",
	},
	{
		label: "গুড়",
		image: "/images/jholagur-catagory.jpg",
		href: "/products/all?category=gur",
	},
	{
		label: "নুডুলস",
		image: "/images/noodles.jpg",
		href: "/products/all?category=noodles",
	},
	// {
	// 	label: "চিপস",
	// 	image: "/images/alur-chips.jpg",
	// 	href: "#all-products",
	// },
];

export function StorefrontHero() {
	return (
		<section className="border-b border-border bg-muted/50">
			<div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-6 px-4 py-7 sm:px-6 sm:py-10 md:grid-cols-12 md:gap-8 md:py-14">
				{/* Left: Authentic Story, CTAs & Mini Collection Cards */}
				<div className="space-y-4 md:col-span-7">
					<h1 className="text-[28px] font-bold leading-[1.25] tracking-tight text-foreground sm:text-[34px] lg:text-[42px]">
						কোন প্রকার কেমিক্যাল বা প্রিজারভেটিভ ছাড়াই হোমমেড পণ্য সরাসরি আপনার ঘরে
						পৌঁছে দিচ্ছি।
					</h1>
					

					{/* Small Square Collection Cards */}
					<div className="pt-2">
						<div className="grid max-w-2xl grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
							{HERO_COLLECTIONS.map((item) => (
								<Card
									key={item.label}
									size="sm"
									className="group gap-0 rounded-lg py-0 bg-background"
								>
									<Link
										href={item.href}
										className="flex flex-col overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									>
										<div className="relative aspect-square w-full overflow-hidden bg-muted">
											<Image
												src={item.image}
												alt={item.label}
												fill
												sizes="(max-width: 640px) 22vw, 100px"
												className="object-cover"
											/>
										</div>
										<span className="px-1 py-1.5 text-center text-[11px] font-medium leading-tight text-foreground sm:text-xs">
											{item.label}
										</span>
									</Link>
								</Card>
							))}
						</div>
					</div>

					{/* Mobile-Friendly Action Buttons */}
					<div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:gap-3">
						<Button
							render={<Link href="/products/all" />}
							nativeButton={false}
							size="lg"
							className="h-11 w-full rounded-[8px] px-6 text-[15px] font-semibold sm:w-auto"
						>
							Shop Now
						</Button>
<Link
	href="#reviews"
	className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-border bg-background px-5 text-[15px] font-medium text-foreground transition-colors hover:bg-muted/50 sm:w-auto"
>
	<span className="flex items-center gap-0.5 text-[#D97706]" aria-hidden="true">
		<Star className="h-4 w-4 fill-[#D97706]" />
		<Star className="h-4 w-4 fill-[#D97706]" />
		<Star className="h-4 w-4 fill-[#D97706]" />
		<Star className="h-4 w-4 fill-[#D97706]" />
		<Star className="h-4 w-4 fill-[#D97706]" />
	</span>
	<span>হ্যাপি কাস্টোমার</span>
</Link>
					</div>
				</div>

				{/* Right: Auto-sliding 3-Image Swiper with Pagination */}
				<div className="hidden md:block md:col-span-5">
					<HeroImageSlider />
				</div>
			</div>
		</section>
	);
}
