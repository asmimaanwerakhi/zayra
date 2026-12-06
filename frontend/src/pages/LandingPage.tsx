import Footer from '../components/Footer'
import Header from '../components/Header'
import CategorySection from '../components/category-section'
import CollectionBanner from '../components/collection-banner'
import HeroSection from '../components/hero-section'
import ProductSection from '../components/product-section'
import SubHeroSection from '../components/sub-hero-section'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SubHeroSection />
        <CategorySection />
        <ProductSection />
        <CollectionBanner />
      </main>
      <Footer />
    </div>
  )
}
