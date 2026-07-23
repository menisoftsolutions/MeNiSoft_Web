import Image from "next/image";
import {
  Megaphone,
  Monitor,
  Package,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";

const SERVICES = [
  {
    icon: Package,
    title: "Product Development",
    description:
      "We build scalable, secure and high-performance products for startups and enterprises.",
  },
  {
    icon: Monitor,
    title: "Website Development",
    description:
      "Modern, responsive and SEO-friendly websites that represent your brand.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile apps for Android and iOS.",
  },
  {
    icon: Users,
    title: "CRM / ERP Development",
    description:
      "Custom CRM and ERP solutions, plus payment gateway integrations, to streamline your operations.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Performance marketing, SEO, social media and brand growth strategies.",
  },
  {
    icon: Sparkles,
    title: "SaaS Development",
    description:
      "End-to-end SaaS products built to scale, from MVP to enterprise-ready platforms.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative isolate w-full scroll-mt-[var(--header-height)] overflow-hidden py-24"
    >
      <Image src="/hero_bg.png" alt="" fill className="-z-10 object-cover" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <span className="text-sm font-medium text-primary">What We Do</span>
        <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Services that power your business
        </h2>
        <p className="mt-3 max-w-xl text-lg text-muted-foreground">
          Everything you need under one roof — from the first line of code to
          the campaign that brings customers in.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-10">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <Icon
                  className="mt-0.5 size-6 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative min-h-[28rem] overflow-hidden rounded-2xl lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop"
              alt="Our team collaborating on a software project"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
