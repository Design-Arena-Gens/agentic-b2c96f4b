'use client';

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const pillars = [
  {
    label: "Rebuild the foundation",
    headline: "Audit & instrumentation",
    text: "We reconstruct your funnel, audience segments, and attribution so spend feeds the metrics your CFO actually tracks.",
    metrics: ["Tracking blueprint delivered in 7 days", "Channel by channel ROI targets", "Full-funnel leakage map"]
  },
  {
    label: "Engineer profitable scale",
    headline: "Predictive media buying",
    text: "Scenario-based budgets, rapid-fire creative sprints, and LTV-driven bidding that compounds instead of decays.",
    metrics: ["Weekly experiment sprints", "Creative winners proven by revenue", "Bid automation tuned to LTV windows"]
  },
  {
    label: "Multiply lifetime value",
    headline: "Lifecycle monetization",
    text: "We combine paid, email, and SMS to capture more revenue per visitor—without ballooning acquisition costs.",
    metrics: ["Retention programs deployed by day 30", "Automated upsell frameworks", "Net-new offers for existing buyers"]
  }
];

export default function GrowthFormula() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-navy/60">Growth Formula</span>
            <h2 className="mt-4 text-3xl font-heading font-semibold text-navy sm:text-4xl">
              A profit engine built to crush wasted spend and unlock reliable scale.
            </h2>
            <p className="mt-4 text-base text-slate-700 sm:text-lg">
              Every engagement starts with aligning on the scoreboard: revenue targets, payback windows, and unit
              economics. From there we deploy our 90-day scale protocol—structured experiments, conversion tuning, and
              lifecycle monetization—to beat the forecast.
            </p>
            <div className="mt-8 rounded-3xl bg-gradient-to-br from-navy to-[#122d56] p-8 text-white shadow-lg">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Performance Snapshot</p>
              <div className="mt-6 flex flex-col gap-6 sm:flex-row">
                <div>
                  <p className="text-3xl font-heading">58%</p>
                  <p className="mt-1 text-sm text-white/70">Reduction in wasted spend</p>
                </div>
                <div>
                  <p className="text-3xl font-heading">22 days</p>
                  <p className="mt-1 text-sm text-white/70">Median time to cash-flow positive</p>
                </div>
                <div>
                  <p className="text-3xl font-heading">3.2x</p>
                  <p className="mt-1 text-sm text-white/70">Lift in blended LTV within 6 months</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.headline}
                className="group rounded-3xl border border-navy/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="text-xs uppercase tracking-[0.3em] text-electric/70">{pillar.label}</span>
                <h3 className="mt-4 text-2xl font-heading text-navy">{pillar.headline}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                <ul className="mt-4 space-y-2">
                  {pillar.metrics.map((metric) => (
                    <li key={metric} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="mt-[6px] inline-block h-2 w-2 rounded-full bg-accent"></span>
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
