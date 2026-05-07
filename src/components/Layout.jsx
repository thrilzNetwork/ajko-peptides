import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../i18n'
import { ChevronDown, Menu, X } from 'lucide-react'
import { categories } from '../data/peptides'
import ChatWidget from './ChatWidget'
import LanguageToggle from './LanguageToggle'
import AgeVerification from './AgeVerification'

export default function Layout({ children }) {
  const { t, lang } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-ajko-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/ajko-logo.png" alt="AJKO Group" className="h-7 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <div className="relative">
              <button
                onClick={() => setCatOpen(!catOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-ajko-text hover:bg-ajko-light transition-colors"
              >
                {t('nav_categories')}
                <ChevronDown size={14} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
              </button>
              {catOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-ajko-border py-2 z-50">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/category/${c.id}`}
                      onClick={() => setCatOpen(false)}
                      className="block px-4 py-2 text-sm text-ajko-text hover:bg-ajko-purpleLight hover:text-ajko-purple transition-colors"
                    >
                      {(lang === 'es' && c.nameEs ? c.nameEs : c.name)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/blog" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === '/blog' ? 'text-ajko-purple bg-ajko-purpleLight' : 'text-ajko-text hover:bg-ajko-light'}`}>{t('nav_research_blog')}</Link>
            <Link to="/about" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === '/about' ? 'text-ajko-purple bg-ajko-purpleLight' : 'text-ajko-text hover:bg-ajko-light'}`}>{t('nav_about')}</Link>
            <Link to="/connect" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === '/connect' ? 'text-ajko-purple bg-ajko-purpleLight' : 'text-ajko-text hover:bg-ajko-light'}`}>{t('nav_provider')}</Link>
            <LanguageToggle />
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/connect"
              className="px-5 py-2.5 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white text-sm font-semibold transition-colors"
            >
              {t('nav_connect')}
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <LanguageToggle />
            <button
              className="p-2 text-ajko-muted hover:text-ajko-text"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-ajko-border bg-white">
            <div className="px-4 py-3 border-b border-ajko-border">
              <p className="text-xs font-semibold text-ajko-muted uppercase tracking-wider mb-2">{t('nav_categories')}</p>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/category/${c.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 text-sm text-ajko-text"
                >
                  {(lang === 'es' && c.nameEs ? c.nameEs : c.name)}
                </Link>
              ))}
            </div>
            <Link to="/about" onClick={() => setMenuOpen(false)} className="block px-4 py-3 text-sm font-medium text-ajko-text border-b border-ajko-border">{t('nav_about')}</Link>
            <Link to="/connect" onClick={() => setMenuOpen(false)} className="block px-4 py-3 text-sm font-medium text-ajko-text border-b border-ajko-border">{t('nav_provider')}</Link>
            <div className="p-4">
              <Link to="/connect" onClick={() => setMenuOpen(false)} className="block w-full text-center py-3 rounded-xl bg-ajko-purple text-white font-semibold">{t('nav_connect')}</Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ajko-border bg-ajko-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <img src="/ajko-logo.png" alt="AJKO Group" className="h-8 w-auto mb-4" />
              <p className="text-sm text-ajko-muted">{t('footer_tagline')}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ajko-text mb-3">{t('nav_directory')}</h4>
              <ul className="space-y-2">
                {categories.slice(0,4).map((c) => (
                  <li key={c.id}>
                    <Link to={`/category/${c.id}`} className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{(lang === 'es' && c.nameEs ? c.nameEs : c.name)}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ajko-text mb-3">{t('nav_company')}</h4>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_about')}</Link></li>
                <li><Link to="/connect" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_provider')}</Link></li>
                <li><span className="text-sm text-ajko-muted">{t('nav_become_partner')}</span></li>
                <li><Link to="/blog" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_research_blog')}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ajko-text mb-3">{t('nav_legal')}</h4>
              <ul className="space-y-2">
                <li><Link to="/terms" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_terms')}</Link></li>
                <li><Link to="/privacy" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_privacy')}</Link></li>
                <li><Link to="/refund" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_disclosures')}</Link></li>
                <li><Link to="/shipping" className="text-sm text-ajko-muted hover:text-ajko-purple transition-colors">{t('nav_compliance')}</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-ajko-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-ajko-muted text-center md:text-left">
              © {new Date().getFullYear()} AJKO Group. {t('footer_copyright')}
            </p>
            <p className="text-xs text-ajko-muted/60">{t('footer_disclaimer')}</p>
          </div>
        </div>
      </footer>
      <ChatWidget />
      <AgeVerification />
    </div>
  )
}