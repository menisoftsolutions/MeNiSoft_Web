"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Menisoft delivered our academic portal on time and the quality exceeded our expectations. Their team is professional, responsive and easy to work with.",
    name: "Priya Raghavan",
    role: "Director, RIMS Faculty of Nursing",
    initials: "PR",
  },
  {
    quote:
      "From design to deployment, Menisoft handled our plumbing consultancy website end-to-end. Clean code, clear communication throughout the project.",
    name: "Arun Prakash",
    role: "Founder, Five Flow Infra",
    initials: "AP",
  },
  {
    quote:
      "Our online academy needed a reliable partner for both the website and ongoing support — Menisoft delivered exactly that, and more.",
    name: "Kavitha S",
    role: "Coordinator, Sri Karpom Karpipom Academy",
    initials: "KS",
  },
];

const FEATURED_CLIENTS = [
  { name: "Sri Karpom Karpipom", src: "/companies/sri_karpom_karpipom_logo.webp" },
  { name: "Five Flow", src: "/companies/five_flow_logo.webp" },
  { name: "Skill Up Languages", src: "/companies/skillup_languages_logo.webp" },
  { name: "Top Grade", src: "/companies/topgrade_logo.webp" },
];

const CYCLE_MS = 4000;

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((i) => (i + 1) % TESTIMONIALS.length);
    }, CYCLE_MS);
    return () => clearInterval(interval);
  }, []);

  const testimonial = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      className="w-full scroll-mt-[var(--header-height)] border-t border-border bg-background py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr_1fr] lg:gap-8">
          <div>
            <span className="text-sm font-medium text-primary">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Loved by our clients
            </h2>
          </div>

          <div className="rounded-2xl border border-border bg-background p-8 shadow-sm">
            <Quote className="size-8 fill-primary text-primary" />
            <p className="mt-4 text-lg text-foreground">
              {testimonial.quote}
            </p>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    aria-label={`Show testimonial from ${t.name}`}
                    onClick={() => setActive(i)}
                    className={`size-1.5 rounded-full transition-colors ${
                      i === active ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="text-sm font-medium text-primary">
              Featured Clients
            </span>
            <div className="mt-6 grid grid-cols-2 gap-6">
              {FEATURED_CLIENTS.map((client) => (
                <div key={client.name} className="relative h-8">
                  <Image
                    src={client.src}
                    alt={client.name}
                    fill
                    className="object-contain object-left"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
