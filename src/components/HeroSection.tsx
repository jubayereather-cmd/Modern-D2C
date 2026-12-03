import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_GALLERY, HERO_METRICS } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  selectedPrice: number;
}

export function HeroSection({ selectedPrice }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentFrame = HERO_GALLERY[activeIndex];

  return (
    <section id="hardware" className="border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400 mb-4">
                Everyday Carry · CNC Machined 6061-T6 Aluminum
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.4rem)',
                  textWrap: 'balance',
                }}
              >
                One Magnetic Dock. Zero Cable Clutter.
              </h1>

              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                A precision-milled aluminum charging station with snap-on magnetic
                alignment for phone, earbuds, and smartwatch—engineered to fold flat
                for carry-on travel.
              </p>

              <dl className="border-t border-zinc-800/80 divide-y divide-zinc-800/80 mb-8 text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-400">Wireless Output</dt>
                  <dd className="text-zinc-200 font-medium text-right">
                    15W Qi2 Magnetic Snap + Braided USB-C
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-400">Travel Geometry</dt>
                  <dd className="text-zinc-200 font-medium text-right">
                    14.2mm Pocket-Flat Hinge Architecture
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-zinc-400">Fulfillment</dt>
                  <dd className="text-zinc-200 font-medium text-right">
                    Free US &amp; CA Shipping · Global Priority
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#order"
                className="inline-flex items-center gap-2.5 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span>Order Dock — ${selectedPrice}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#configurations"
                className="text-sm font-medium text-zinc-300 hover:text-white underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
              >
                Compare Bundle Savings
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800/90 flex-1 min-h-[280px] sm:min-h-[380px]">
              <ResilientImage
                src={currentFrame.src}
                alt={currentFrame.alt}
                fallbackTitle={currentFrame.label}
                className="w-full h-full object-cover aspect-[16/10] lg:aspect-auto lg:h-full transition-opacity duration-200"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono text-zinc-300 mb-1">
                  {currentFrame.label}
                </p>
                <p className="text-sm text-zinc-100 font-medium max-w-lg">
                  {currentFrame.caption}
                </p>
              </div>
            </div>

            <div
              className="grid grid-cols-3 gap-3"
              role="tablist"
              aria-label="Product angle selector"
            >
              {HERO_GALLERY.map((frame, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(index)}
                    className={`group flex items-center gap-3 p-2 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isSelected
                        ? 'bg-zinc-900 border-indigo-500 text-white'
                        : 'bg-zinc-900/50 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    <div className="w-12 h-9 rounded-lg overflow-hidden bg-zinc-950 shrink-0 hidden sm:block">
                      <ResilientImage
                        src={frame.src}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold truncate">
                        {frame.label}
                      </span>
                      <span className="block text-[11px] text-zinc-500 truncate">
                        View {index + 1} / {HERO_GALLERY.length}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 mt-1">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
