"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const ORDER_STORAGE_KEY = "ghoroaSwadOrder";

function toBanglaDigit(value) {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return value.toString().replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
}

export default function ThankYouContent() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = window.sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!savedOrder) return;

    try {
      setOrder(JSON.parse(savedOrder));
    } catch {
      window.sessionStorage.removeItem(ORDER_STORAGE_KEY);
    }
  }, []);

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <Image src="/asset/images/logo.png" alt="ঘরোয়া স্বাদ লোগো" width={68} height={68} sizes="68px" className="logo" />
            <span className="brand-name">ঘরোয়া স্বাদ</span>
          </Link>
          <Link href="/" className="btn btn-outline btn-sm">হোম পেইজে ফিরে যান</Link>
        </div>
      </header>

      <main className="thankyou-section">
        <div className="container narrow">
          <div className="thankyou-card">
            <div className="success-icon">✓</div>
            <h1>ধন্যবাদ! আপনার অর্ডারটি গৃহীত হয়েছে</h1>
            <p className="ty-subtitle">
              আমাদের প্রতিনিধি শীঘ্রই আপনার নম্বরে কল করে অর্ডারটি কনফার্ম করবেন। সর্বোচ্চ ৫ দিনের মধ্যে আপনার ঠিকানায় পণ্য পৌঁছে যাবে।
            </p>

            <div className="order-receipt">
              <h3>অর্ডার সামারি</h3>
              <div className="receipt-row"><span>অর্ডার আইডি:</span><strong>{order?.orderId || "#GS-1042"}</strong></div>
              <div className="receipt-row"><span>ক্রেতার নাম:</span><strong>{order?.name || "সম্মানিত ক্রেতা"}</strong></div>
              <div className="receipt-row"><span>মোবাইল নম্বর:</span><strong>{order?.phone || "01304-649286"}</strong></div>
              <div className="receipt-row"><span>ঠিকানা:</span><strong>{order?.address || "আপনার প্রদত্ত ঠিকানা"}</strong></div>
              <div className="receipt-row"><span>পণ্য ও পরিমাণ:</span><strong>{order ? `কুমড়াবড়ি (৫০০ গ্রাম) × ${toBanglaDigit(order.qty)} জার` : "কুমড়াবড়ি (৫০০ গ্রাম) × ১ জার"}</strong></div>
              <div className="receipt-row"><span>পেমেন্ট পদ্ধতি:</span><strong>ক্যাশ অন ডেলিভারি</strong></div>
              <div className="receipt-row total"><span>সর্বমোট বিল:</span><strong>{order ? `${toBanglaDigit(order.total)} টাকা` : "১০০০ টাকা"}</strong></div>
            </div>

            <div className="delivery-reminder">
              <strong>জরুরি পরামর্শ:</strong> পার্সেল হাতে পাওয়ার পর ডেলিভারি ম্যানের সামনেই প্যাকেজ ও পণ্যের অবস্থা চেক করে নেবেন।
            </div>

            <div className="ty-actions">
              <a style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }} href="https://wa.me/8801304649286" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                WhatsApp-এ যোগাযোগ করুন <span>&nbsp;(01304-649286)</span>
              </a>
              <Link href="/" className="btn btn-outline">আরও অর্ডার করুন</Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p style={{ textAlign: "center", paddingBottom: "30px" }}>© ২০২৬ ঘরোয়া স্বাদ</p>
      </footer>
    </>
  );
}
