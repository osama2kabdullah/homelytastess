import Image from "next/image";
import Link from "next/link";
import FAQ from "./components/faq";
import Checkout from "./components/checkout";
import ReelSlider from "./reel-slider";
import ReviewSlider from "./review-slider";

const visualCards = [
  {
    src: "/asset/images/preparation-and-packaging.jpg",
    alt: "ভালোভাবে ধোয়া ও বাছাই",
    title: "ভালোভাবে ধোয়া ও বাছাই",
    copy: "খাঁতি চাল কুমড়া ও ডাল পরিষ্কার পানিতে ধুয়ে প্রস্তুত করা হয়।",
  },
  {
    src: "/asset/images/drying-hygiene.jpg",
    alt: "মাছিমুক্ত পরিবেশে শুকানো",
    title: "মাছিমুক্ত নিরাপদ পরিবেশ",
    copy: "সম্পূর্ণ ঢেকে পরিচ্ছন্ন জায়গায় রোদে শুকানো হয়।",
  },
  {
    src: "/asset/images/mashkalai-dal.jpg",
    alt: "খাঁটি মাষকলাই ডাল",
    title: "খাঁটি মাষকলাই ডাল",
    copy: "ভালোভাবে বেছে ও ধুয়ে আসল মাষকলাই ডাল দিয়ে তৈরি।",
  },
];

export default function HomePage() {
  return (
    <>
      <div className="top-strip">
        <div className="container strip-inner">
          <span>সারা বাংলাদেশে ক্যাশ অন ডেলিভারি</span>
          <span>অগ্রিম কোনো টাকা লাগবে না</span>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link href="/" className="brand">ঘরোয়া স্বাদ</Link>
          <div className="header-actions">
            <a href="tel:01304649286" className="header-phone">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              <span>01304-649286</span>
            </a>
            <a href="#order-section" className="btn btn-primary btn-sm btn-jerk">অর্ডার করুন</a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-action">
            <h1>চাল কুমড়া ও মাশকলাইয়ের ডাল দিয়ে বানানো কুমড়া বড়ি</h1>
            <p className="hero-short">মাছি ও ধুলাবালিমুক্ত পরিবেশে ধুয়ে যত্ন করে বানানো।</p>
            <div className="price-main">
              <span className="price-cut">১১০০৳</span>
              <strong className="price-sale">৯০০৳</strong>
              <span className="price-unit">৫০০ গ্রাম জার</span>
              <span className="price-badge">অফার</span>
            </div>
            <br />
            <a href="#order-section" className="btn btn-primary btn-lg btn-block cta-pulse hero-cta-btn">
              <span>এখনই অর্ডার করুন</span>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </a>
          </div>
          <div className="hero-main-frame container">
            <Image src="/asset/images/hero-kumrabori.jpg" alt="ঘরোয়া স্বাদ কুমড়াবড়ি জার" width={1536} height={2048} sizes="(max-width: 1040px) 100vw, 1040px" priority />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>দেখুন কীভাবে পরম যত্নে তৈরি হয়</h2>
              <p>বাজারের খোলা বড়ির মতো ধুলাবালি বা মাছি পড়ার কোনো সুযোগ নেই</p>
            </div>

            <div className="visual-showcase">
              {visualCards.map((card) => (
                <article className="visual-card" key={card.title}>
                  <div className="visual-img">
                    <Image src={card.src} alt={card.alt} width={720} height={960} sizes="(max-width: 820px) 100vw, 33vw" />
                  </div>
                  <div className="visual-caption">
                    <h3>{card.title}</h3>
                    <p>{card.copy}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="reels-section">
              <div className="reels-head">
                <h3>ছোট রিল ভিডিওতে দেখুন বাস্তব চিত্র</h3>
                <p>তৈরির পরিচ্ছন্নতা, প্যাকেজিং ও রান্নার ব্যবহার</p>
              </div>
              <ReelSlider />
            </div>

            <div className="center-cta">
              <a href="#order-section" className="btn btn-primary btn-lg cta-pulse">এখনই অর্ডার করতে চাই</a>
            </div>
          </div>
        </section>

        <div className="hero-thumb-row container">
          <div className="hero-thumb">
            <Image src="/asset/images/preparation-and-packaging.jpg" alt="সিল করা প্লাস্টিক জার" width={720} height={960} sizes="50vw" />
            <span>এয়ারটাইট জার</span>
          </div>
          <div className="hero-thumb">
            <Image src="/asset/images/use-and-serving.jpg" alt="তরকারিতে কুমড়াবড়ি" width={479} height={640} sizes="50vw" />
            <span>রান্নায় ব্যবহার</span>
          </div>
        </div>

        <section className="section bg-subtle">
          <div className="container">
            <div className="specs-wrapper">
              <div className="spec-col">
                <h3>এক নজরে পণ্যের তথ্য</h3>
                <ul className="clean-list">
                  <li><span>উপাদান:</span> <strong>খাঁটি চাল কুমড়া ও ডাল</strong></li>
                  <li><span>ওজন ও প্যাক:</span> <strong>৫০০ গ্রাম (প্লাস্টিক জার)</strong></li>
                  <li><span>সংরক্ষণ:</span> <strong>ফ্রিজ লাগবে না (মুখ বন্ধ রাখুন)</strong></li>
                  <li><span>মেয়াদ:</span> <strong>৩–৪ মাস ভালো থাকে</strong></li>
                  <li><span>অর্ডার সীমা:</span> <strong>যত জার প্রয়োজন তত জার</strong></li>
                </ul>
              </div>
              <div className="spec-col guarantee-col">
                <h3>নিশ্চিন্ত রিটার্ন গ্যারান্টি</h3>
                <ul className="clean-list">
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg><span>ডেলিভারি ম্যানের সামনে প্যাকেজ চেক করে নেবেন।</span></li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg><span>পণ্য নষ্ট থাকলে ডেলিভারি চার্জসহ টাকা ফেরত।</span></li>
                  <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg><span>ভুল পণ্য গেলে সম্পূর্ণ ফ্রিতে প্রতিস্থাপন।</span></li>
                  <li className="note-line"><span>* ডেলিভারি ম্যান চলে আসার পর অভিযোগ গ্রহণযোগ্য নয় (ছবি/ভিডিও রাখুন)।</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>ক্রেতাদের আসল রিভিউ</h2>
              <p>যারা নিয়মিত আমাদের কুমড়াবড়ি নিচ্ছেন</p>
            </div>
            <ReviewSlider />
          </div>
        </section>

        <section className="section bg-subtle">
          <div className="container narrow">
            <div className="section-head"><h2>সাধারণ কিছু প্রশ্ন</h2></div>
            <FAQ />
          </div>
        </section>

        <Checkout />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <Image src="/asset/images/logo.png" alt="ঘরোয়া স্বাদ" width={144} height={144} sizes="144px" className="footer-logo" />
            <p>খাঁটি ও স্বাস্থ্যসম্মত ঘরোয়া খাবারের বিশ্বস্ত ঠিকানা।</p>
          </div>
          <div className="footer-right">
            <a href="tel:01304649286" className="footer-link"><span>ফোন ও WhatsApp: 01304-649286</span></a>
            <a href="https://www.facebook.com/homelytastess/" target="_blank" rel="noopener noreferrer" className="footer-link"><span>Facebook: ঘরোয়া স্বাদ</span></a>
          </div>
        </div>
        <div className="footer-copy"><span>© ২০২৬ ঘরোয়া স্বাদ। সর্বস্বত্ব সংরক্ষিত।</span></div>
      </footer>

      <div className="support-box" aria-label="কাস্টমার সাপোর্ট">
        <a href="https://wa.me/8801304649286" target="_blank" rel="noopener noreferrer" className="support-item wa-btn" title="WhatsApp-এ মেসেজ দিন">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.584-1.726a12.74 12.74 0 0 0 6.32 1.676h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.384h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.906 1.024 1.042-3.808-.252-.402a10.585 10.585 0 0 1-1.624-5.636c0-5.864 4.772-10.636 10.642-10.636 2.842 0 5.512 1.108 7.52 3.118a10.568 10.568 0 0 1 3.114 7.522c0 5.866-4.774 10.63-10.636 10.63z" /></svg>
        </a>
        <a href="https://m.me/homelytastess/" target="_blank" rel="noopener noreferrer" className="support-item msg-btn" title="Messenger-এ মেসেজ দিন">
          <svg width="21" height="21" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.82 3 3 8.38 3 15.02c0 3.78 1.89 7.15 4.84 9.35V29l4.43-2.43c1.19.33 2.45.51 3.73.51 7.18 0 13-5.38 13-12.02S23.18 3 16 3zm1.3 16.18-3.31-3.53-6.46 3.53 7.11-7.55 3.39 3.53 6.38-3.53-7.11 7.55z" /></svg>
        </a>
      </div>
    </>
  );
}