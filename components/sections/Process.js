import Container from "@/components/ui/Container";

const steps = [
  {
    day: "Days 1-14",
    title: "Deep dive & rebuild",
    description:
      "Analytics overhaul, creative + audience mining, and cross-channel roadmap. We fix the plumbing before we pour more spend.",
    bullets: ["Tracking & attribution repair", "Revenue guardrails set with finance", "Creative brief built from data"]
  },
  {
    day: "Days 15-45",
    title: "Aggressive testing sprints",
    description:
      "Rapid-fire experiments across paid social, search, and CRO. Daily reporting tied to revenue and margin—not clicks.",
    bullets: ["Predictive budget model live", "Daily pacing against KPIs", "Weekly creative + offer deployment"]
  },
  {
    day: "Days 46-90",
    title: "Scale & automate",
    description:
      "Double down on winners, introduce new channels, and build retention workflows to compound LTV while CPA drops.",
    bullets: ["Lifecycle automations deployed", "Scaling scenarios tested", "Performance-based compensation kicks in"]
  }
];

export default function Process() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-4 text-center sm:mx-auto sm:max-w-3xl">
          <span className="text-xs uppercase tracking-[0.4em] text-navy/60">90-Day Sprint</span>
          <h2 className="text-3xl font-heading font-semibold text-navy sm:text-4xl">
            A proven operating system engineered to hit your payback window.
          </h2>
          <p className="text-base text-slate-700 sm:text-lg">
            Every sprint is mapped to specific revenue and margin milestones, so you know exactly what’s happening, what
            it costs, and what returns you’re buying.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.day} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-electric">{step.day}</span>
              <h3 className="mt-4 text-2xl font-heading text-navy">{step.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{step.description}</p>
              <ul className="mt-5 space-y-2">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-[6px] inline-flex h-2 w-2 rounded-full bg-electric"></span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
