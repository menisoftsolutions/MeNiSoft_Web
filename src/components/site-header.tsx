import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Products", href: "#products" },
  { label: "Testimonials", href: "#testimonials" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-[var(--header-height)] w-full max-w-7xl items-center justify-between px-6">
        <Link href="/" className="shrink-0">
          <Image src="/logo.webp" alt="Menisoft" width={112} height={26} priority />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-foreground hover:text-foreground/70"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button size="lg">
          Book a Call
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </header>
  );
}
