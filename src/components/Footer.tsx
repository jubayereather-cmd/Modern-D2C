export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display font-bold text-sm text-zinc-200 tracking-tight">
            KOVACARRY
          </span>
          <span aria-hidden="true">·</span>
          <span>2-Year Hardware Warranty · Tracked US, CA &amp; Global Shipping</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#hardware"
            className="hover:text-zinc-300 transition-colors whitespace-nowrap"
          >
            Hardware
          </a>
          <a
            href="#configurations"
            className="hover:text-zinc-300 transition-colors whitespace-nowrap"
          >
            Configurations
          </a>
          <a
            href="#engineering"
            className="hover:text-zinc-300 transition-colors whitespace-nowrap"
          >
            Specs
          </a>
          <a
            href="#order"
            className="hover:text-zinc-300 transition-colors whitespace-nowrap"
          >
            Checkout
          </a>
        </div>
      </div>
    </footer>
  );
}
