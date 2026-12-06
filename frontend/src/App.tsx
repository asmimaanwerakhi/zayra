import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SeoHead from './components/SeoHead'
import AboutUsPage from './pages/AboutUsPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminLoginPage from './pages/AdminLoginPage'
import CareersPage from './pages/CareersPage'
import CommunityPage from './pages/CommunityPage'
import CompanyPage from './pages/CompanyPage'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'
import HelpCenterPage from './pages/HelpCenterPage'
import LeadershipPage from './pages/LeadershipPage'
import LandingPage from './pages/LandingPage'
import PressPage from './pages/PressPage'
import ProductPage from './pages/ProductPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import SupportTeamPage from './pages/SupportTeamPage'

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
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/press" element={<PressPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/help-center" element={<HelpCenterPage />} />
        <Route path="/support-team" element={<SupportTeamPage />} />
        <Route path="/community" element={<CommunityPage />} />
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
