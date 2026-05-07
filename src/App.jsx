import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import PeptidePage from './pages/PeptidePage'
import ProviderReferral from './pages/ProviderReferral'
import AboutPage from './pages/AboutPage'
import BlogPage from './pages/BlogPage'
import LegalPage from './components/LegalPage'

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/peptide/:id" element={<PeptidePage />} />
        <Route path="/connect" element={<ProviderReferral />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/terms" element={<LegalPage page="terms" />} />
        <Route path="/privacy" element={<LegalPage page="privacy" />} />
        <Route path="/refund" element={<LegalPage page="refund" />} />
        <Route path="/shipping" element={<LegalPage page="shipping" />} />
      </Routes>
    </Layout>
  )
}
