import { Check } from 'lucide-react';
import { PRODUCT_TIERS, type ProductTier, type TierId } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HardwareCollectionProps {
  selectedTierId: TierId;
  onSelectTier: (tierId: TierId) => void;
}

export function HardwareCollection({
  selectedTierId,
  onSelectTier,
}: HardwareCollectionProps) {
  const handleSelect = (tier: ProductTier) => {
    onSelectTier(tier.id);
    const orderEl = document.getElementById('order');
    if (orderEl) {
      orderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="configurations" className="border-b border-zinc-800/80 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400 mb-2">
              Modular Kits · Direct From Manufacturing
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Choose Your Workstation Setup
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Every kit includes braided USB-C power cabling and 2-year hardware
            replacement coverage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {PRODUCT_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-2xl bg-zinc-900/70 border transition-transform duration-150 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-indigo-500'
                    : 'border-zinc-800/90 hover:border-zinc-700'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-zinc-900">
                  <ResilientImage
                    src={tier.image}
                    alt={tier.imageAlt}
                    fallbackTitle={tier.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-2">
                      <span>{tier.category}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {tier.name}
                      </h3>
                      <div className="flex items-baseline gap-2 shrink-0">
                        {tier.compareAtPrice && (
                          <span className="font-mono text-xs text-zinc-500 line-through tabular-nums">
                            ${tier.compareAtPrice}
                          </span>
                        )}
                        <span className="font-mono text-base font-semibold text-white tabular-nums">
                          ${tier.price}.00
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                      {tier.description}
                    </p>

                    <ul className="space-y-2 border-t border-zinc-800/80 pt-4 mb-6 text-xs text-zinc-300">
                      {tier.inBox.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-indigo-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-1">
                    <div className="text-xs text-zinc-500 mb-3">
                      {tier.availability}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelect(tier)}
                      className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        isSelected
                          ? 'bg-indigo-500 text-white hover:bg-indigo-400'
                          : 'bg-zinc-950 text-zinc-100 border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900'
                      }`}
                    >
                      {isSelected ? 'Selected in Checkout' : `Select ${tier.shortName}`}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
