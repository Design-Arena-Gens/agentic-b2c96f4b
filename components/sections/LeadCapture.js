'use client';

import { useState } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const budgetOptions = ["$25k - $50k / month", "$50k - $100k / month", "$100k - $250k / month", "$250k+ / month"];
const goals = ["Scale customer acquisition", "Improve ROAS & profitability", "Launch new offer or market", "Accelerate retention & LTV"];
const timeframes = ["Need wins inside 30 days", "Ready in 60-90 days", "Planning for next quarter"];

export default function LeadCapture() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    if (!payload.name || !payload.email || !payload.company) {
      setStatus({ state: "error", message: "Please complete the required fields." });
      return;
    }

    try {
      setStatus({ state: "loading", message: "" });
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      setStatus({
        state: "success",
        message: "You're on the books. Expect a calendar invite within one business day."
      });
      event.currentTarget.reset();
    } catch (error) {
      setStatus({
        state: "error",
        message: "Something went wrong. Please email hello@adcraze.com and we’ll jump on it."
      });
    }
  }

  return (
    <section id="consultation" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-navy/60">Book A Strategy Intensive</span>
          <h2 className="mt-4 text-3xl font-heading font-semibold text-navy sm:text-4xl">
            Lock in a 45-minute deep dive with the operators who scale brands past the plateau.
          </h2>
          <p className="mt-4 text-base text-slate-700 sm:text-lg">
            Bring your revenue numbers, KPIs, and questions. We’ll map the exact levers we’d pull in the first 90 days—and
            if it’s not a fit, we’ll tell you straight.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/40"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">Your Name*</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Alex Morgan"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/40"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">Company*</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Brand or company"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/40"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">Email*</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/40"
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">Monthly Ad Spend</label>
                <select
                  name="budget"
                  defaultValue=""
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/40"
                >
                  <option value="" disabled>
                    Select range
                  </option>
                  {budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">Primary Goal</label>
                <select
                  name="goal"
                  defaultValue=""
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/40"
                >
                  <option value="" disabled>
                    Choose a focus
                  </option>
                  {goals.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">Timeline</label>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {timeframes.map((timeframe) => (
                    <label
                      key={timeframe}
                      className="flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:border-electric/50 hover:bg-electric/5"
                    >
                      <input type="radio" name="timeline" value={timeframe} className="accent-electric" />
                      <span>{timeframe}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.25em] text-slate-500">What’s happening right now?</label>
                <textarea
                  name="context"
                  rows={4}
                  placeholder="Share the bottlenecks, metrics, or campaigns we should see before the call."
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/40"
                ></textarea>
              </div>
            </div>
            <Button type="submit" className="mt-8 w-full">
              Secure My Consultation
            </Button>
            {status.state === "loading" && (
              <p className="mt-3 text-center text-sm text-slate-500">Submitting details...</p>
            )}
            {status.state === "success" && (
              <p className="mt-3 text-center text-sm font-medium text-electric">{status.message}</p>
            )}
            {status.state === "error" && (
              <p className="mt-3 text-center text-sm font-medium text-accent">{status.message}</p>
            )}
          </form>
          <div
            id="contact"
            className="flex flex-col gap-6 rounded-3xl border border-navy/15 bg-gradient-to-br from-navy via-[#11284c] to-[#0A1A35] p-8 text-white shadow-2xl"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Prefer Email?</p>
              <h3 className="mt-3 text-2xl font-heading text-white">Send us your numbers, we’ll send back a plan.</h3>
              <p className="mt-3 text-sm text-white/70">
                Email <a href="mailto:hello@adcraze.com" className="underline">hello@adcraze.com</a> or drop a note below. We reply within one business day.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">Immediate Questions</p>
              <p className="mt-3 text-sm text-white/80">
                Want to see reporting templates, case studies, or how we structure performance comp? Ask and we’ll bring
                it to your consult.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">Need proof right now?</p>
              <p className="mt-3 text-sm text-white/80">
                Request access to our anonymized dashboards showing real ROAS, LTV, and payback windows from current
                clients.
              </p>
              <Button as="a" href="mailto:proof@adcraze.com" variant="secondary" className="mt-5 w-full">
                Request Dashboard Access
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
