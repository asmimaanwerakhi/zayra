import { ArrowUpRight } from 'lucide-react'
import heroImage from '../assets/hero-section-image.webp'
import './hero-section.css'

const customerAvatars = ['👩🏻', '👨🏻', '👩🏼', '👨🏽']

export default function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-section-title">
      <div className="hero-section__copy">
        <h1 id="hero-section-title">
          Unleash Your Style Shop the Latest Trends
        </h1>
        <p className="hero-section__description">
          Discover the latest trends &amp; express your style effortlessly. Shop
          exclusive collections with premium designs, just for you!
        </p>

        <a className="hero-section__cta" href="#shop">
          <span>Shop Now</span>
          <span className="hero-section__cta-icon" aria-hidden="true">
            <ArrowUpRight size={22} strokeWidth={1.8} />
          </span>
        </a>

        <div className="hero-section__reviews">
          <div className="hero-section__review-copy">
            <h2>25 Million+</h2>
            <p>
              Real reviews from our happy customers!
              <br />
              See what fashion lovers are saying about
              <br />
              our quality, style, and service.
            </p>
          </div>
          <div className="hero-section__avatars" aria-label="Happy customers">
            {customerAvatars.map((avatar, index) => (
              <span
                className="hero-section__avatar"
                key={`${avatar}-${index}`}
                aria-hidden="true"
              >
                {avatar}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-section__image">
        <img src={heroImage} alt="Model wearing a relaxed casual outfit" />
      </div>
    </section>
  )
}
