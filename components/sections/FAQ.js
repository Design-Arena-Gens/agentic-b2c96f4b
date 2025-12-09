'use client';

import { useState } from "react";
import Container from "@/components/ui/Container";

const faqs = [
  {
    question: "What industries do you specialize in?",
    answer:
      "We focus on e-commerce, subscription brands, B2B SaaS, and high-ticket services with average monthly ad spend of $25k-$500k. The common thread is a clear revenue target and appetite for aggressive growth."
  },
  {
    question: "How is your performance-based pricing structured?",
    answer:
      "We charge a base retainer that covers operating costs plus a performance kicker tied to revenue or profit KPIs we agree on together. If we miss the KPI threshold, you keep the kicker."
  },
  {
    question: "Do you replace our current team or work alongside them?",
    answer:
      "Both models work. Many clients keep us as their media and lifecycle task force while internal teams focus on product and brand. We’ll integrate into your Slack, standups, and reporting rhythms."
  },
  {
    question: "How soon can we launch after the kickoff?",
    answer:
      "We move fast. Tracking fixes and growth roadmap are delivered within 14 days. Initial tests launch by day 21, with full acceleration unlocked after we validate the early wins."
  },
  {
    question: "What kind of reporting should we expect?",
    answer:
      "You’ll get a live Looker Studio dashboard plus a weekly executive scorecard summarizing spend, revenue, CAC, payback, and LTV. We align with finance so the numbers match your books."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-slate-900 py-20 text-white sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-white/60">FAQ</span>
          <h2 className="mt-4 text-3xl font-heading font-semibold text-white sm:text-4xl">
            Straight answers before we ever ask for trust.
          </h2>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = index === openIndex;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] transition"
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-heading text-white"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  {faq.question}
                  <span className="text-2xl text-electric">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className="px-6 pb-6 text-sm leading-relaxed text-white/80">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
