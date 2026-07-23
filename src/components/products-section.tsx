import { Award, Briefcase, Building2, Heart, Images, Send, UserRound } from "lucide-react";

const PRODUCTS = [
  {
    icon: Images,
    name: "MeniGallery",
    description:
      "A stunning gallery and portfolio showcase platform for creatives and businesses.",
    color: "bg-orange-500",
    comingSoon: false,
  },
  {
    icon: UserRound,
    name: "MeniCRM",
    description:
      "Complete CRM solution to manage customers, leads, sales & support.",
    color: "bg-primary",
    comingSoon: false,
  },
  {
    icon: Send,
    name: "MeniRelay",
    description:
      "Real-time messaging and notification relay for connected teams and apps.",
    color: "bg-purple-500",
    comingSoon: true,
  },
];

const STATS = [
  { icon: Briefcase, value: "50+", label: "Projects Delivered" },
  { icon: Heart, value: "20+", label: "Happy Clients" },
  { icon: Building2, value: "10+", label: "Industries Served" },
  { icon: Award, value: "99%", label: "Client Satisfaction" },
];

export function ProductsSection() {
  return (
    <section
      id="products"
      className="w-full scroll-mt-[var(--header-height)] py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-medium text-primary">
              Our Products
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Our Products
            </h2>
          </div>
          <a
            href="#"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
          >
            View all products
            <span aria-hidden>→</span>
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map(({ icon: Icon, name, description, color, comingSoon }) => (
            <div
              key={name}
              className="relative overflow-hidden rounded-2xl border border-dashed border-border bg-background p-6 transition-shadow hover:shadow-sm"
            >
              {comingSoon && (
                <span className="absolute top-0 right-0 rounded-bl-lg bg-foreground px-3 py-1 text-[10px] font-semibold tracking-wide text-background uppercase">
                  Coming Soon
                </span>
              )}

              <div
                className={`flex size-12 items-center justify-center rounded-xl ${color}`}
              >
                <Icon className="size-6 text-white" />
              </div>
              <h3 className="mt-4 font-semibold">{name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {description}
              </p>

              {comingSoon ? (
                <span className="mt-4 inline-block text-sm font-medium text-muted-foreground">
                  Notify me
                </span>
              ) : (
                <a
                  href="#"
                  className="mt-4 flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
                >
                  Learn More
                  <span aria-hidden>→</span>
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 rounded-2xl bg-background border border-border px-8 py-10 sm:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-foreground">
                <Icon className="size-5" />
              </div>
              <div>
                <p className="text-xl font-bold text-primary">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
