function Columns({ count }: { count: number }) {
  return Array.from({ length: count }).map((_, i) => (
    <div key={i} className="h-full" />
  ));
}

export function SiteGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="mx-auto grid h-full w-full max-w-7xl grid-cols-3 divide-x divide-dashed divide-border border-x border-dashed border-border px-6 sm:hidden">
        <Columns count={3} />
      </div>
      <div className="mx-auto hidden h-full w-full max-w-7xl grid-cols-5 divide-x divide-dashed divide-border border-x border-dashed border-border px-6 sm:grid lg:hidden">
        <Columns count={5} />
      </div>
      <div className="mx-auto hidden h-full w-full max-w-7xl grid-cols-7 divide-x divide-dashed divide-border border-x border-dashed border-border px-6 lg:grid">
        <Columns count={7} />
      </div>
    </div>
  );
}
