"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const UNIT_PRICE = 900;
const DELIVERY_CHARGE = 100;
const ORDER_STORAGE_KEY = "ghoroaSwadOrder";

function toBanglaDigit(value) {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return value.toString().replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
}

export default function Checkout() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = quantity * UNIT_PRICE;
  const total = subtotal + DELIVERY_CHARGE;

  function submitOrder(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const form = new FormData(event.currentTarget);
    const order = {
      orderId: `#GS-${Math.floor(1000 + Math.random() * 9000)}`,
      name: String(form.get("name") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      address: String(form.get("address") || "").trim(),
      qty: quantity,
      total,
    };

    window.sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        router.push("/thank-you");
      });
    });
  }

  return (
    <section className="section order-area" id="order-section">
      <div className="container">
        <div className="checkout-box">
          <div className="checkout-top">
            <h2>অর্ডার করতে নিচের তথ্য দিন</h2>
            <p>পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে টাকা পরিশোধ করবেন</p>
          </div>

          <form id="orderForm" className="checkout-grid" onSubmit={submitOrder}>
            <div className="checkout-inputs">
              <div className="field">
                <label htmlFor="custName">আপনার নাম *</label>
                <input type="text" id="custName" name="name" placeholder="পূর্ণ নাম লিখুন" required />
              </div>

              <div className="field">
                <label htmlFor="custPhone">মোবাইল নম্বর *</label>
                <input type="tel" id="custPhone" name="phone" placeholder="01XXXXXXXXX" required />
              </div>

              <div className="field">
                <label htmlFor="custAddress">সম্পূর্ণ ঠিকানা *</label>
                <textarea id="custAddress" name="address" rows="3" placeholder="বাসা/গ্রাম, রোড, থানা ও জেলার নাম লিখুন" required />
              </div>

              <div className="field">
                <label htmlFor="custNote">কোনো নোট থাকলে লিখুন (ঐচ্ছিক)</label>
                <input type="text" id="custNote" name="note" placeholder="যেমন: বিকেলে ডেলিভারি দিলে ভালো হয়" />
              </div>
            </div>

            <div className="checkout-summary">
              <div className="item-card">
                <Image src="/asset/images/hero-kumrabori.jpg" alt="কুমড়াবড়ি" width={54} height={54} sizes="54px" />
                <div className="item-info">
                  <h4>কুমড়াবড়ি (৫০০ গ্রাম জার)</h4>
                  <span>৯০০ টাকা / জার</span>
                </div>
                <div className="qty-box">
                  <button type="button" id="qtyMinus" aria-label="পরিমাণ কমান" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
                  <input type="number" id="qtyInput" value={quantity} min="1" readOnly aria-label="পরিমাণ" />
                  <button type="button" id="qtyPlus" aria-label="পরিমাণ বাড়ান" onClick={() => setQuantity((value) => value + 1)}>+</button>
                </div>
              </div>

              <div className="price-rows">
                <div className="p-row">
                  <span>পণ্যের দাম (<span id="summaryQty">{toBanglaDigit(quantity)}</span> জার)</span>
                  <span id="subtotalAmount">{toBanglaDigit(subtotal)} টাকা</span>
                </div>
                <div className="p-row">
                  <span>ডেলিভারি চার্জ (সারা দেশ)</span>
                  <span>১০০ টাকা</span>
                </div>
                <div className="p-row grand">
                  <span>সর্বমোট বিল</span>
                  <span id="totalAmount">{toBanglaDigit(total)} টাকা</span>
                </div>
              </div>

              <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg> সর্বোচ্চ ৫ দিনে ডেলিভারি</span>
              <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg> ক্যাশ অন ডেলিভারি (অগ্রিম পেমেন্ট নেই)</span>
              <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg> ডেলিভারি ম্যানের সামনে চেক করে নেবেন</span>

              <br /><br />

              <button type="submit" className="btn btn-primary btn-block btn-lg cta-pulse" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    <span className="visually-hidden">লোড হচ্ছে...</span>
                  </>
                ) : (
                  <span>অর্ডার কনফার্ম করুন • <span id="btnTotal">{toBanglaDigit(total)}</span>৳</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
