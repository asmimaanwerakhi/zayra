import Footer from '../components/Footer'
import Header from '../components/Header'
import CategorySection from '../components/category-section'
import CollectionBanner from '../components/collection-banner'
import FeaturedCollections from '../components/featured-collections'
import HeroSection from '../components/hero-section'
import ProductSection from '../components/product-section'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <ProductSection />
        <CollectionBanner />
        <FeaturedCollections />
      </main>
      <Footer />
    </div>
  )
}
