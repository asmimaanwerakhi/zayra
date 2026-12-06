import { ArrowUpRight } from 'lucide-react'
import fullSetImage from '../assets/series/full-set-middle-image.webp'
import topPantsImage from '../assets/series/top-pants.webp'
import topShirtImage from '../assets/series/top-shirts.webp'
import topTshirtImage from '../assets/series/top-tshirt.webp'
import winterCollectionImage from '../assets/series/winter-collections.webp'

const collections = [
  {
    name: 'Top Pants Series',
    image: topPantsImage,
    imageAlt: 'Model wearing a casual outfit with pants',
    placement: 'md:col-start-1 md:row-start-1',
  },
  {
    name: 'Top Shirt Series',
    image: topTshirtImage,
    imageAlt: 'Model wearing a casual t-shirt',
    placement: 'md:col-start-1 md:row-start-2',
  },
  {
    name: 'Full Set Series',
    image: fullSetImage,
    imageAlt: 'Model wearing a coordinated plaid outfit',
    placement:
      'aspect-[4/5] sm:col-span-2 sm:aspect-[2/1] md:col-start-2 md:col-span-1 md:row-start-1 md:row-span-2 md:aspect-auto',
  },
  {
    name: 'Winter Collection Series',
    image: winterCollectionImage,
    imageAlt: 'Model wearing a winter jacket',
    placement: 'md:col-start-3 md:row-start-1',
  },
  {
    name: 'Top Shirts Series',
    image: topShirtImage,
    imageAlt: 'Model wearing a textured button-up shirt',
    placement: 'md:col-start-3 md:row-start-2',
  },
]

export default function FeaturedCollections() {
  return (
    <section
      aria-labelledby="featured-collections-title"
      className="mx-auto mt-12 w-full max-w-[1600px] px-4 pb-14 sm:px-6 md:px-9"
    >
      <header className="mb-8 text-center sm:mb-10">
        <h2
          className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl"
          id="featured-collections-title"
        >
          Our Featured Collections
        </h2>
        <p className="mt-2 text-sm text-neutral-500">Recently added shirts!</p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:aspect-[1.95/1] md:grid-cols-3 md:grid-rows-2 md:gap-[18px]">
        {collections.map((collection) => (
          <a
            aria-label={`Shop ${collection.name}`}
            className={`group relative block aspect-[4/3] min-h-[220px] overflow-hidden rounded-[24px] bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 md:aspect-auto md:min-h-0 ${collection.placement}`}
            href="#product-section-title"
            key={collection.name}
          >
            <img
              alt={collection.imageAlt}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              src={collection.image}
            />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 text-left text-white sm:p-5">
              <span className="max-w-[75%] text-base font-medium leading-snug drop-shadow sm:text-lg">
                {collection.name.split(' ').slice(0, -1).join(' ')}
                <br />
                Series
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-neutral-950 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight aria-hidden="true" size={18} />
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
