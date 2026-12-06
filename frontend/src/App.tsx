import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SeoHead from './components/SeoHead'
import AboutUsPage from './pages/AboutUsPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminLoginPage from './pages/AdminLoginPage'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'
import LandingPage from './pages/LandingPage'
import ProductPage from './pages/ProductPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'

function AdminRouteSeo() {
  const { pathname } = useLocation()
  if (!pathname.startsWith('/admin')) return null

  return (
    <SeoHead
      description="Zayra store administration."
      noindex
      title="Admin | Zayra"
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <AdminRouteSeo />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/*" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
