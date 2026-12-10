"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { SwiperSlide } from "swiper/react";
import MediaCarousel from "./media-carousel";
import styles from "./review-slider.module.css";

const reviews = [
  {
    src: "/asset/images/customer-review-1.jpg",
    alt: "ক্রেতার কুমড়াবড়ি কেনার অভিজ্ঞতা",
    width: 654,
    height: 947,
  },
  {
    src: "/asset/images/customer-review-2.jpg",
    alt: "ক্রেতার লিখিত রিভিউ",
    width: 720,
    height: 1358,
  },
  {
    src: "/asset/images/customer-review-3.jpg",
    alt: "ক্রেতার লিখিত রিভিউ",
    width: 720,
    height: 1612,
  },
  {
    src: "/asset/images/customer-review-4.jpg",
    alt: "ক্রেতার বার্তায় কুমড়াবড়ি খেয়ে ভালো লাগার কথা",
    width: 720,
    height: 1482,
  },
  {
    src: "/asset/images/customer-review-5.jpg",
    alt: "মেসেঞ্জার চ্যাটে কুমড়াবড়ি নিয়ে ক্রেতার মতামত",
    width: 720,
    height: 1612,
  },
];

export default function ReviewSlider() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <>
      <MediaCarousel label="ক্রেতাদের রিভিউ">
        {reviews.map((review, index) => (
          <SwiperSlide key={review.src} className={styles.slide}>
            <button
              type="button"
              className={styles.imageButton}
              onClick={() => setLightboxIndex(index)}
              aria-label={`রিভিউ ${index + 1} বড় করে দেখুন`}
            >
              <Image
                src={review.src}
                alt={review.alt}
                fill
                sizes="(max-width: 599px) 88vw, (max-width: 767px) 60vw, (max-width: 1023px) 44vw, (max-width: 1279px) 32vw, 25vw"
                className={styles.image}
              />
              <span className={styles.zoomHint} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4M11 8v6M8 11h6" />
                </svg>
              </span>
            </button>
          </SwiperSlide>
        ))}
      </MediaCarousel>

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={Math.max(lightboxIndex, 0)}
        slides={reviews}
        plugins={[Zoom]}
      />
    </>
  );
}