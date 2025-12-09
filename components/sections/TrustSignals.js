import Container from "@/components/ui/Container";

const painPoints = [
  {
    title: "You’re tired of guessing what works.",
    body: "Random creative tests and copy tweaks aren’t a strategy. We run tightly structured experiments that connect first-click through to revenue."
  },
  {
    title: "Agency retainers drain cash without accountability.",
    body: "We operate on performance-aligned models so you never pay for activity—you pay for profitable growth."
  },
  {
    title: "Scaling feels fragile.",
    body: "We shore up tracking, conversion paths, and data feedback loops so every dollar has a job and your growth is predictable."
  }
];

export default function TrustSignals() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-navy/60">Why Adcraze</span>
          <h2 className="mt-4 text-3xl font-heading font-semibold text-navy sm:text-4xl">
            Built for teams that demand financial rigor—not vanity metrics.
          </h2>
          <p className="mt-4 text-base text-slate-700 sm:text-lg">
            We plug into your internal dashboards so you see exactly how ad dollars turn into booked revenue, repeat
            purchases, and real cash flow.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-3">
          {painPoints.map((point) => (
            <div key={point.title} className="rounded-3xl border border-slate-200/70 bg-white p-8 shadow-sm">
              <span className="inline-block rounded-full bg-navy/5 px-3 py-1 text-xs font-semibold text-navy/70">
                No More Waste
              </span>
              <h3 className="mt-5 text-xl font-heading text-navy">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{point.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
