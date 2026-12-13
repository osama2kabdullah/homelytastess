"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useSyncExternalStore } from "react";

import "swiper/css";
import "swiper/css/pagination";

const HERO_SLIDES = [
	{
		src: "/images/hero-kumrabori.jpg",
		alt: "ঘরোয়া স্বাদ-এর রোদে শুকানো ঐতিহ্যবাহী কুমড়োবড়ি",
	},
	{
		src: "/images/hero-gur.jpg",
		alt: "রাজশাহীর খাঁটি খেজুরের গুড় ও পাটালি",
	},
	{
		src: "/images/hero-achar.jpg",
		alt: "ঘরোয়া পরিবেশে তৈরি খাঁটি আচার",
	},
];

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function HeroImageSlider() {
	const mounted = useSyncExternalStore(
		subscribeToHydration,
		getClientSnapshot,
		getServerSnapshot
	);

	if (!mounted) {
		return (
			<div className="relative h-full w-full">
				<Image
					src={HERO_SLIDES[0].src}
					alt={HERO_SLIDES[0].alt}
					fill
					priority
					sizes="(max-width: 768px) 100vw, 42vw"
					className="object-cover"
				/>
			</div>
		);
	}

	return (
		<div className="relative aspect-[4/4] w-full overflow-hidden rounded-[12px] border border-border bg-background [&_.swiper-pagination-bullet-active]:bg-neutral-900 [&_.swiper-pagination-bullet]:bg-white/90 [&_.swiper-pagination-bullet]:opacity-90">
			<Swiper
				modules={[Autoplay, Pagination]}
				slidesPerView={1}
				loop={true}
				autoplay={{
					delay: 3500,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
				}}
				pagination={{
					clickable: true,
				}}
				className="h-full w-full"
			>
				{HERO_SLIDES.map((slide, index) => (
					<SwiperSlide key={slide.src} className="relative h-full w-full">
						<Image
							src={slide.src}
							alt={slide.alt}
							fill
							priority={index === 0}
							sizes="(max-width: 768px) 100vw, 42vw"
							className="object-cover"
						/>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	);
}
