'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const stats = [
  { label: "Average ROAS in 90 Days", value: "4.6x" },
  { label: "Revenue Added Last 12 Months", value: "$42M" },
  { label: "Clients Scaling Past 8 Figures", value: "67%" }
];

const logos = ["NimbusWear", "VoltCycle", "FreshCart", "HaloHomes", "NorthPeak", "RallyLabs"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 gradient-hero"></div>
      <div className="absolute inset-0 noise opacity-30"></div>
      <Container className="relative z-10 flex flex-col gap-16 pb-20 pt-24 sm:gap-20 sm:pb-28 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
          <div className="flex flex-col gap-8">
            <motion.p
              className="inline-flex max-w-max items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/70"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Performance Advertising Agency
            </motion.p>
            <motion.h1
              className="text-4xl font-heading font-semibold leading-tight sm:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              We only win when you win. Turn wasted ad spend into unstoppable revenue.
            </motion.h1>
            <motion.p
              className="max-w-xl text-base text-white/80 sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Adcraze is the performance partner for founders and marketing leaders tired of paying for impressions. We
              build ROI-proven funnels that compound, while you keep control of spend, data, and the upside.
            </motion.p>
            <motion.div
              className="flex flex-col gap-4 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Button as={Link} href="#consultation" className="w-full sm:w-auto">
                Book a Strategy Call
              </Button>
              <Button
                as={Link}
                variant="secondary"
                href="#contact"
                className="w-full sm:w-auto border-white/40 text-white/90 hover:text-white"
              >
                See Growth Scenarios
              </Button>
            </motion.div>
            <motion.div
              className="grid gap-4 sm:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-3xl font-heading font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-widest text-white/60">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div
            className="relative grid place-items-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-highlight">
              <div className="absolute -left-12 top-16 hidden h-32 w-32 rounded-full bg-electric/40 blur-3xl sm:block"></div>
              <div className="absolute -right-12 bottom-8 hidden h-28 w-28 rounded-full bg-accent/40 blur-3xl sm:block"></div>
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-white/60">Live Campaign Monitor</p>
                  <p className="mt-4 text-3xl font-heading text-white">+232% revenue lift</p>
                  <p className="mt-2 text-sm text-white/70">in 47 days for a DTC beauty brand</p>
                  <div className="mt-6 h-24 w-full rounded-xl bg-gradient-to-br from-electric/60 to-electric/10 p-3">
                    <div className="h-full rounded-lg bg-white/80">
                      <div className="h-full w-3/4 rounded-lg bg-electric"></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">Revenue Share Earned</p>
                    <p className="mt-1 text-2xl font-heading text-white">$182,400</p>
                  </div>
                  <div className="rounded-full bg-accent px-4 py-2 text-sm font-heading text-white">Aligned Incentives</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="text-xs uppercase tracking-[0.4em] text-white/50">Trusted By</span>
          <div className="grid grid-cols-2 gap-4 text-white/60 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <div
                key={logo}
                className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold uppercase tracking-widest"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
