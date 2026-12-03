import { IMAGES, TECH_SPECS, TESTIMONIAL } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function EngineeringSection() {
  return (
    <section id="engineering" className="border-b border-zinc-800/80 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400 mb-2">
                Materials &amp; Tolerance · Precision Machining
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3"
                style={{ textWrap: 'balance' }}
              >
                Milled from Solid Alloy. Built to Travel Flat.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                Plastic travel pads warp and overheat during overnight 15W fast
                charging. KovaCarry machines its entire frame from 6061-T6 aluminum
                to act as a continuous passive heatsink while adding structural
                weight for effortless one-handed phone removal.
              </p>
            </div>

            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800/90">
              <ResilientImage
                src={IMAGES.cncDetail}
                alt="Macro detail of KovaCarry CNC-machined chamfered aluminum edge and stainless steel hinge"
                fallbackTitle="CNC-Machined Hinge & Chassis"
                className="w-full h-full object-cover"
              />
            </div>

            <figure className="pt-2 border-t border-zinc-800/80">
              <blockquote className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-3">
                “{TESTIMONIAL.quote}”
              </blockquote>
              <figcaption className="text-xs text-zinc-400">
                <span className="font-semibold text-zinc-200">
                  {TESTIMONIAL.author}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{TESTIMONIAL.role}</span>
                <span aria-hidden="true"> · </span>
                <span>{TESTIMONIAL.organization}</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800/90 p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-zinc-800/80">
                <h3 className="font-display text-lg font-semibold text-white">
                  Technical Specifications
                </h3>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">
                  Rev. 2026 Hardware
                </span>
              </div>

              <dl className="divide-y divide-zinc-800/80">
                {TECH_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                  >
                    <dt className="text-xs sm:text-sm text-zinc-400 shrink-0">
                      {spec.label}
                    </dt>
                    <dd className="font-mono text-xs sm:text-sm text-zinc-100 sm:text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
