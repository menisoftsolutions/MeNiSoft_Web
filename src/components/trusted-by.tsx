"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";

const COMPANIES = [
  "a11y_digitech_logo.webp",
  "agamagizh_logo.webp",
  "auctus_logo.webp",
  "five_flow_logo.webp",
  "gcc_logo.webp",
  "gloup_logo.webp",
  "hita_logo.webp",
  "koko_farms_logo.webp",
  "rims_logo.webp",
  "rvr_logo.webp",
  "skillup_languages_logo.webp",
  "sri_karpom_karpipom_logo.webp",
  "tastenow_logo.webp",
  "thaagam_logo.webp",
  "topgrade_logo.webp",
].map((file) => `/companies/${file}`);

export function TrustedBy() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 50,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="w-full border-y border-border bg-[#FBFBFB]">
      <div className="mx-auto w-full max-w-7xl px-6 py-10">
        <p className="text-center text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Trusted by businesses of all sizes
        </p>
        <div
          className="mt-10 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div ref={trackRef} className="flex w-max items-center gap-14">
            {[...COMPANIES, ...COMPANIES].map((src, i) => (
              <div
                key={i}
                className="relative h-9 w-32 shrink-0 opacity-50 grayscale transition-opacity hover:opacity-90"
              >
                <Image src={src} alt="" fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
