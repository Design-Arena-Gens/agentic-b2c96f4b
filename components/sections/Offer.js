import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const inclusions = [
  "Performance-based compensation with guaranteed KPI guardrails",
  "Senior operator pod plugged directly into your Slack and dashboards",
  "Weekly executive scorecard tied to finance-approved metrics",
  "Creative lab producing new, revenue-tested assets every 7 days",
  "Lifecycle + retention automations designed to multiply LTV",
  "30-day opt-out if we don’t hit the agreed leading indicators"
];

export default function Offer() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.4em] text-navy/60">Engagement Model</span>
          <h2 className="mt-4 text-3xl font-heading font-semibold text-navy sm:text-4xl">
            Performance partnership. We scale your revenue, you control the spend.
          </h2>
          <p className="mt-4 text-base text-slate-700 sm:text-lg">
            We price on a hybrid retainer + revenue share so our incentives stay aligned with yours. If we don’t hit the
            agreed KPIs, you don’t pay the performance kicker. No long-term lock-ins.
          </p>
          <ul className="mt-8 grid gap-3">
            {inclusions.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                <span className="mt-[6px] inline-flex h-2 w-2 rounded-full bg-accent"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-electric/30 bg-white p-10 shadow-xl">
          <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-electric/30 blur-3xl"></div>
          <div className="absolute -right-12 bottom-6 h-28 w-28 rounded-full bg-accent/30 blur-3xl"></div>
          <p className="text-xs uppercase tracking-[0.3em] text-electric">Plan Your Scale</p>
          <h3 className="mt-4 text-2xl font-heading text-navy">
            What does hitting your next revenue plateau actually look like?
          </h3>
          <p className="mt-3 text-sm text-slate-600">
            Tell us your numbers and we’ll bring a bespoke growth scenario to your consult—complete with budgets,
            timeline, and channel mix.
          </p>
          <div className="mt-6 rounded-2xl bg-slate-50 p-6">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Sample scenario</span>
              <span className="font-heading text-electric">+$1.2M MRR</span>
            </div>
            <div className="mt-4 grid gap-4 text-sm text-slate-600">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Acquisition Spend</p>
                <p className="font-heading text-lg text-navy">$180k → $240k</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Payback Window</p>
                <p className="font-heading text-lg text-navy">28 Days</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Projected LTV</p>
                <p className="font-heading text-lg text-navy">$740 → $920</p>
              </div>
            </div>
          </div>
          <Button href="#consultation" as="a" className="mt-8 w-full">
            Request Your Projection
          </Button>
        </div>
      </Container>
    </section>
  );
}
