import { ArrowUpRight } from 'lucide-react'
import desktopBanner from '../assets/mens_plaid_collection_banner_1920x760.webp'
import mobileBanner from '../assets/mobile_plaid_duo_banner_900x1100.webp'

export default function CollectionBanner() {
  return (
    <section
      aria-label="Men's plaid collection"
      className="mx-auto mt-8 w-full max-w-[1200px] px-4 pb-16 sm:px-6 md:px-9"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white sm:rounded-3xl">
        <picture>
          <source media="(max-width: 639px)" srcSet={mobileBanner} />
          <img
            alt="Models wearing men's plaid shirts"
            className="block h-auto w-full"
            decoding="async"
            loading="lazy"
            src={desktopBanner}
          />
        </picture>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-[72%] rounded-xl bg-white/90 px-3 py-2 text-center sm:max-w-none sm:bg-transparent sm:px-0 sm:py-0">
            <h2 className="text-xl font-medium tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
              Get 50% Off
            </h2>
            <p className="mt-1 text-[10px] leading-snug text-neutral-800 sm:mt-2 sm:text-xs">
              For all new product purchases
              <br />
              Min. purchase $450.00
            </p>
            <a
              className="mx-auto mt-3 inline-flex h-8 items-center gap-2 rounded-full bg-neutral-950 px-4 text-[10px] font-medium text-white transition hover:bg-neutral-700 sm:mt-5 sm:h-10 sm:px-5 sm:text-xs"
              href="#product-section-title"
            >
              Shop Now
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
