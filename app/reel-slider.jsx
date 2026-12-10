"use client";

import { SwiperSlide } from "swiper/react";
import MediaCarousel from "./media-carousel";
import styles from "./reel-slider.module.css";

const reels = [
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Fhomelytastess%2Fvideos%2F1691470085966415%2F&show_text=false&width=267&t=0",
    title: "বড়ি তৈরী করার প্রসেস",
    caption: "রিল ১: বড়ি তৈরী করার প্রসেস",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2208005180110052%2F&show_text=false&width=267&t=0",
    title: "মাশকালাই ডাল ভাঙ্গানো",
    caption: "রিল ২: মাশকালাই ডাল ভাঙ্গানো",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2257880278945970%2F&show_text=false&width=267&t=0",
    title: "চালকুমড়া প্রস্তুতি করণ",
    caption: "রিল ৩: চালকুমড়া প্রস্তুতি করণ",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1453838099641074%2F&show_text=false&width=267&t=0",
    title: "Facebook Reel 4",
    caption: "রিল ৪",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1485059337155535%2F&show_text=false&width=267&t=0",
    title: "Facebook Reel 5",
    caption: "রিল ৫",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1886138672394377%2F&show_text=false&width=267&t=0",
    title: "Facebook Reel 6",
    caption: "রিল ৬",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1018610157963989%2F&show_text=false&width=267&t=0",
    title: "Facebook Reel 7",
    caption: "রিল ৭",
  },
];

export default function ReelSlider() {
  return (
    <MediaCarousel label="তৈরির ভিডিও রিল">
      {reels.map((reel) => (
        <SwiperSlide key={reel.src} className={styles.slide}>
          <div className="reel-card">
            <div className="reel-frame">
              <iframe
                src={reel.src}
                title={reel.title}
                width="267"
                height="476"
                loading="lazy"
                scrolling="no"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
            <div className="reel-caption">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              <span>{reel.caption}</span>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </MediaCarousel>
  );
}