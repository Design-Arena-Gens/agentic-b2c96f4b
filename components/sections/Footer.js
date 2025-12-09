import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Footer() {
  return (
    <footer className="bg-navy py-16 text-white">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">Adcraze</p>
          <h3 className="mt-4 text-2xl font-heading text-white">
            Performance-driven advertising. We scale your revenue—not your costs.
          </h3>
          <p className="mt-4 text-sm text-white/70">
            HQ in Austin, TX · Remote worldwide. Proud partner to venture-backed brands and bootstrapped powerhouses
            alike.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
            <span>hello@adcraze.com</span>
            <span>•</span>
            <span>+1 (737) 777-4074</span>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Ready When You Are</p>
          <h4 className="mt-3 text-lg font-heading text-white">Get your growth projection within 24 hours.</h4>
          <p className="mt-3 text-sm text-white/70">
            Share your spend and revenue goals—we’ll tell you exactly how we’d hit them.
          </p>
          <Button as="a" href="#consultation" className="mt-6 w-full">
            Start the Conversation
          </Button>
        </div>
      </Container>
      <Container className="mt-12 border-t border-white/10 pt-6 text-xs text-white/60">
        © {new Date().getFullYear()} Adcraze. All rights reserved.
      </Container>
    </footer>
  );
}
