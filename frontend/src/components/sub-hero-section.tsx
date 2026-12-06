import creamJacketImage from '../assets/cream_jacket_full_bleed_1200x750.webp'
import jacketShowcaseImage from '../assets/fashion_jackets_showcase_1200x750.webp'

export default function SubHeroSection() {
  return (
    <section
      aria-label="Featured jacket collections"
      className="mx-auto mt-8 grid w-full max-w-[1600px] grid-cols-1 gap-[18px] px-4 pb-10 sm:grid-cols-2 sm:px-6 md:grid-cols-3 md:px-9"
    >
      <a
        className="group block aspect-[16/10] overflow-hidden rounded-[32px]"
        href="#shop"
        aria-label="Shop cream jacket collection"
      >
        <img
          alt="Model wearing a cream corduroy jacket"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={creamJacketImage}
        />
      </a>

      <a
        className="group block aspect-[16/10] overflow-hidden rounded-[32px]"
        href="#shop"
        aria-label="Explore the jacket collection"
      >
        <img
          alt="Cream and dark jackets displayed on hangers"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={jacketShowcaseImage}
        />
      </a>

      <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-[32px] bg-white px-6 text-center">
        <h2 className="max-w-[320px] text-[clamp(28px,2.4vw,40px)] font-medium leading-[1.15] tracking-[-0.04em] text-neutral-950">
          Models wearing
          <br />
          full outfits
        </h2>
        <a
          className="mt-10 inline-flex min-h-10 items-center justify-center rounded-full bg-neutral-950 px-7 text-xs font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          href="#shop"
        >
          Explore more
        </a>
      </div>
    </section>
  )
}
