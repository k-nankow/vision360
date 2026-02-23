"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How long does a 360° tour take?",
      answer: "Most projects are completed within 24-48 hours depending on size.",
    },
    {
      question: "Do you provide hosting?",
      answer: "Yes, we provide secure hosting options depending on your package.",
    },
    {
      question: "Can I use the tour in ads?",
      answer: "Absolutely. All tours are optimized for marketing and paid ads.",
    },
    {
      question: "Do you work internationally?",
      answer: "Currently focused on Bulgaria, but international projects are possible.",
    },
  ];

  return (
    <section className="px-6 py-24 bg-[#111111]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1A1A1A] rounded-2xl p-6 cursor-pointer"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">
                  {faq.question}
                </h3>
                <span className="text-blue-500 text-xl">
                  {openIndex === index ? "-" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <p className="text-gray-400 mt-4">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}