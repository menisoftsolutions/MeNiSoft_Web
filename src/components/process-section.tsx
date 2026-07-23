"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const STEPS = [
  {
    title: "Discover",
    description: "We understand your business needs.",
  },
  {
    title: "Plan",
    description: "We plan the right solution for you.",
  },
  {
    title: "Design",
    description: "We create user-friendly and modern designs.",
  },
  {
    title: "Develop",
    description: "We build scalable and secure software.",
  },
  {
    title: "Deliver",
    description: "We test, deploy and support your product.",
  },
];

const CYCLE_MS = 2200;

export function ProcessSection() {
  const badgeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const setActive = (index: number) => {
      badgeRefs.current.forEach((el, i) => {
        if (!el) return;
        if (i === index) {
          gsap.to(el, {
            scale: 1.15,
            backgroundColor: "#ffffff",
            color: "#0044eb",
            duration: 0.45,
            ease: "back.out(2)",
          });
        } else {
          gsap.to(el, {
            scale: 1,
            backgroundColor: "rgba(255,255,255,0.15)",
            color: "#ffffff",
            duration: 0.45,
            ease: "power2.out",
          });
        }
      });
    };

    setActive(0);
    const interval = setInterval(() => {
      activeIndexRef.current = (activeIndexRef.current + 1) % STEPS.length;
      setActive(activeIndexRef.current);
    }, CYCLE_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="process"
      className="relative isolate w-full scroll-mt-[var(--header-height)] overflow-hidden py-24 text-primary-foreground"
    >
      <Image
        src="https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=1600&auto=format&fit=crop"
        alt=""
        fill
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-primary/85" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <span className="text-sm font-medium text-primary-foreground/70">
          Our Process
        </span>
        <h2 className="mt-3 max-w-sm text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Our simple & proven process
        </h2>

        <div className="mt-16">
          <div className="flex items-center">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex flex-1 items-center">
                <span
                  ref={(el) => {
                    badgeRefs.current[i] = el;
                  }}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < STEPS.length - 1 && (
                  <div className="mx-2 h-0 flex-1 border-t border-dashed border-primary-foreground/30" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-10 sm:grid-cols-5 sm:gap-6">
            {STEPS.map((step) => (
              <div key={step.title}>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm text-primary-foreground/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
