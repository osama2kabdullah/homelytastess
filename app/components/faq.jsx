"use client";

import { useState } from "react";

const faqs = [
  {
    question: "ফ্রিজে রাখতে হবে? কতদিন ভালো থাকে?",
    answer: "ফ্রিজে রাখার প্রয়োজন নেই। জারের মুখ বাতাস না ঢোকার মতো করে আটকে রাখলে ৩–৪ মাস ভালো থাকবে।",
  },
  {
    question: "মোট কত টাকা দিতে হবে এবং অগ্রিম লাগবে কি?",
    answer: "৫০০ গ্রাম জার ৯০০ টাকা + ডেলিভারি চার্জ ১০০ টাকা = মোট ১০০০ টাকা। অগ্রিম কোনো টাকা লাগবে না, ক্যাশ অন ডেলিভারি।",
  },
  {
    question: "কত দিনে ডেলিভারি পাব?",
    answer: "অর্ডার করার পর সারা বাংলাদেশে সর্বোচ্চ ৫ দিনের মধ্যে হোম ডেলিভারি পাবেন।",
  },
  {
    question: "পণ্য নষ্ট বা ভুল হলে করণীয় কী?",
    answer: "ডেলিভারি ম্যানের সামনে চেক করার সময় নষ্ট পেলে ডেলিভারি চার্জসহ টাকা ফেরত পাবেন, আর ভুল পণ্য এলে প্রতিস্থাপন করে দেওয়া হবে।",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const active = activeIndex === index;
        return (
          <div className={`faq-item${active ? " active" : ""}`} key={faq.question}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={active}
              onClick={() => setActiveIndex(active ? -1 : index)}
            >
              {faq.question} <span aria-hidden="true">{active ? "−" : "+"}</span>
            </button>
            {active && <div className="faq-answer">{faq.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
