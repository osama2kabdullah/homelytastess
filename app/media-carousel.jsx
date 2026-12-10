"use client";

import { Children, useState } from "react";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper } from "swiper/react";
import styles from "./media-carousel.module.css";

export default function MediaCarousel({ children, label }) {
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = Children.count(children);

  return (
    <div className={styles.carousel} aria-label={label}>
      <Swiper
        modules={[A11y, Keyboard]}
        slidesPerView={1.12}
        spaceBetween={14}
        breakpoints={{
          600: { slidesPerView: 1.65, spaceBetween: 16 },
          768: { slidesPerView: 2.1, spaceBetween: 18 },
          1024: { slidesPerView: 3.08, spaceBetween: 18 },
        }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.activeIndex)}
        className={styles.swiper}
      >
        {children}
      </Swiper>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => swiper?.slidePrev()}
          disabled={!swiper || swiper.isBeginning}
          aria-label="আগের স্লাইড"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <span className={styles.counter} aria-live="polite">
          {activeIndex + 1} / {slideCount}
        </span>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => swiper?.slideNext()}
          disabled={!swiper || swiper.isEnd}
          aria-label="পরের স্লাইড"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}