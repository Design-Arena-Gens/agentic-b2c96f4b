import Container from "@/components/ui/Container";

const testimonials = [
  {
    quote:
      "They rebuilt our analytics, improved ROAS to 5.1x, and drove an 83% lift in net new customers. For once, finance trusts the marketing numbers.",
    name: "Dana Whitfield",
    role: "COO, HaloHomes",
    result: "+$4.2M ARR in 6 months"
  },
  {
    quote:
      "We cut wasted spend by 54% and reinvested every saved dollar into campaigns we could see were profitable within days. The transparency is unmatched.",
    name: "Luis Martinez",
    role: "Founder, FreshCart",
    result: "230% revenue growth"
  },
  {
    quote:
      "Adcraze hit our CAC target inside 21 days and built the lifecycle automations we’d been putting off for years. Retention is now a profit center.",
    name: "Renee Kumar",
    role: "VP Marketing, RallyLabs",
    result: "36% increase in LTV"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-navy py-20 text-white sm:py-24">
      <Container>
        <div className="flex flex-col gap-4 text-center sm:mx-auto sm:max-w-3xl">
          <span className="text-xs uppercase tracking-[0.4em] text-white/60">Client Proof</span>
          <h2 className="text-3xl font-heading font-semibold text-white sm:text-4xl">
            Revenue teams rely on us when results can’t slip.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.07] p-8 shadow-lg"
            >
              <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-electric/40 blur-2xl"></div>
              <p className="text-lg leading-relaxed text-white/90">“{testimonial.quote}”</p>
              <div className="mt-6">
                <p className="font-heading text-white">{testimonial.name}</p>
                <p className="text-sm text-white/70">{testimonial.role}</p>
                <span className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  {testimonial.result}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
