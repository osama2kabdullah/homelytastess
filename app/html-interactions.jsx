"use client";

import { useEffect } from "react";

const UNIT_PRICE = 900;
const DELIVERY_CHARGE = 100;
const ORDER_STORAGE_KEY = "ghoroaSwadOrder";

function toBanglaDigit(value) {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return value.toString().replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
}

export default function HtmlInteractions({ children, mode = "landing" }) {
  useEffect(() => {
    if (mode === "thank-you") {
      const savedOrder = window.sessionStorage.getItem(ORDER_STORAGE_KEY);
      if (!savedOrder) return;

      try {
        const order = JSON.parse(savedOrder);
        const values = {
          tyOrderId: order.orderId,
          tyName: order.name,
          tyPhone: order.phone,
          tyAddress: order.address,
          tyQty: `কুমড়াবড়ি (৫০০ গ্রাম) × ${toBanglaDigit(order.qty)} জার`,
          tyTotal: `${toBanglaDigit(order.total)} টাকা`,
        };

        Object.entries(values).forEach(([id, value]) => {
          const element = document.getElementById(id);
          if (element) element.textContent = value;
        });
      } catch {
        window.sessionStorage.removeItem(ORDER_STORAGE_KEY);
      }

      return;
    }

    const listeners = [];
    const listen = (element, eventName, handler) => {
      if (!element) return;
      element.addEventListener(eventName, handler);
      listeners.push(() => element.removeEventListener(eventName, handler));
    };

    const faqItems = [...document.querySelectorAll(".faq-item")];
    faqItems.forEach((item) => {
      const button = item.querySelector(".faq-question");
      listen(button, "click", () => {
        const wasActive = item.classList.contains("active");
        faqItems.forEach((faqItem) => {
          faqItem.classList.remove("active");
          const sign = faqItem.querySelector(".faq-question span");
          if (sign) sign.textContent = "+";
        });
        if (!wasActive) {
          item.classList.add("active");
          const sign = item.querySelector(".faq-question span");
          if (sign) sign.textContent = "−";
        }
      });
    });

    const quantityInput = document.getElementById("qtyInput");
    const updatePrice = () => {
      if (!quantityInput) return;
      const quantity = Math.max(1, Number.parseInt(quantityInput.value, 10) || 1);
      quantityInput.value = quantity;
      const subtotal = quantity * UNIT_PRICE;
      const total = subtotal + DELIVERY_CHARGE;
      const values = {
        summaryQty: toBanglaDigit(quantity),
        subtotalAmount: `${toBanglaDigit(subtotal)} টাকা`,
        totalAmount: `${toBanglaDigit(total)} টাকা`,
        btnTotal: toBanglaDigit(total),
      };
      Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
      });
    };

    listen(document.getElementById("qtyMinus"), "click", () => {
      if (!quantityInput) return;
      const currentQuantity = Number.parseInt(quantityInput.value, 10) || 1;
      if (currentQuantity > 1) {
        quantityInput.value = currentQuantity - 1;
        updatePrice();
      }
    });

    listen(document.getElementById("qtyPlus"), "click", () => {
      if (!quantityInput) return;
      quantityInput.value = (Number.parseInt(quantityInput.value, 10) || 1) + 1;
      updatePrice();
    });

    listen(document.getElementById("orderForm"), "submit", (event) => {
      event.preventDefault();
      const quantity = Number.parseInt(quantityInput?.value, 10) || 1;
      const order = {
        orderId: `#GS-${Math.floor(1000 + Math.random() * 9000)}`,
        name: document.getElementById("custName")?.value.trim() || "",
        phone: document.getElementById("custPhone")?.value.trim() || "",
        address: document.getElementById("custAddress")?.value.trim() || "",
        qty: quantity,
        total: quantity * UNIT_PRICE + DELIVERY_CHARGE,
      };
      window.sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
      window.location.href = "/thank-you";
    });

    return () => listeners.forEach((removeListener) => removeListener());
  }, [mode]);

  return children;
}