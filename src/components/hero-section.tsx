import { ArrowRight } from "lucide-react";

import GridMotion from "@/components/GridMotion";
import { Button } from "@/components/ui/button";

const PROJECT_IMAGES = [
  "topgrade-mobile.webp",
  "hita-admin-login.webp",
  "gloup-mobile.webp",
  "rims-screen.webp",
  "hita-admin.webp",
  "sri-karpom-karpipom-screen.webp",
  "rims-admin.webp",
  "hita-screen.webp",
  "topgrade-screen.webp",
  "gcc-mobile.webp",
  "rvr-engineering-portal.webp",
  "fiveflow-screen.webp",
  "topgrade-admin.webp",
  "agamagizh-screen.webp",
  "skillup-languages-screen.webp",
  "auctus-screen.webp",
  "a11yalt-product.webp",
  "fiveflow-admin-screen.webp",
  "a11ydigitech-screen.webp",
].map((file) => `/projects/${file}`);

// const PROJECT_IMAGES = [
//   "photo-1606857521015-7f9fcf423740", // developer at desk
//   "photo-1551434678-e076c223a692", // multiple monitors coding
//   "photo-1541746972996-4e0b0f43e02a", // team meeting
//   "photo-1556761175-4b46a572b786", // dev workspace
//   "photo-1504384308090-c894fdcc538d", // team on laptops
//   "photo-1629904853716-f0bc54eea481", // coder closeup
//   "photo-1580894908361-967195033215", // modern office
//   "photo-1575089976121-8ed7b2a54265", // office collaboration
//   "photo-1560264418-c4445382edbc", // dev workstation
//   "photo-1519241047957-be31d7379a5d", // office team
// ].map(
//   (id) => `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`
// );

const GRID_ITEMS = Array.from(
  { length: 40 },
  (_, i) => PROJECT_IMAGES[i % PROJECT_IMAGES.length]
);

export function HeroSection() {
  return (
    <section className="relative mx-auto flex h-[calc(100vh-var(--header-height)-1px)] w-full overflow-hidden">
      <div
        className="relative mb-12 hidden h-full w-1/2 overflow-hidden bg-neutral-950 md:order-2 md:block"
        style={{
          maskImage: "url(#grid-wave-mask)",
          WebkitMaskImage: "url(#grid-wave-mask)",
          filter: "drop-shadow(-16px 0 24px rgba(0,0,0,0.35))",
        }}
      >
        <svg width="0" height="0" className="absolute">
          <defs>
            <mask id="grid-wave-mask" maskContentUnits="objectBoundingBox">
              <path
                d="M0.12,0 C 0.24,0.35 0.24,0.65 0,1 L1,1 L1,0 Z"
                fill="white"
              />
            </mask>
          </defs>
        </svg>
        <GridMotion items={GRID_ITEMS} gradientColor="#0044eb" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background" />
      </div>

      <div className="flex w-full flex-col justify-start mt-18 gap-6 px-6 py-16 sm:px-10 md:order-1 md:w-1/2 md:px-12 lg:px-24">
        <span className="text-sm font-medium text-primary">
          Software Development Partner
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          We build the software that runs your business
        </h1>
        <p className="max-w-lg text-lg text-muted-foreground">
          Menisoft designs and builds websites, mobile apps, SaaS products,
          and custom software — plus payment gateway integrations, CRM/ERP
          systems, and the marketing to back it all up.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button size="lg">
            Book a Call
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline">
            View Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
