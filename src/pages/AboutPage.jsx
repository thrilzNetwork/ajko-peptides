import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { AlertTriangle, FileText, ShieldCheck, FlaskConical, Beaker, CheckCircle } from 'lucide-react'

export default function AboutPage() {
  const { t } = useLang()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <img src="/ajko-logo.png" alt="AJKO Group" className="h-12 w-auto mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-ajko-text">{t('nav_about')}</h1>
      </div>

      <div className="space-y-8">
        <section className="p-6 rounded-2xl bg-white border border-ajko-border">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck size={22} className="text-ajko-purple" />
            <h2 className="text-xl font-semibold text-ajko-text">{t('about_position')}</h2>
          </div>
          <p className="text-ajko-muted leading-relaxed">{t('about_position_desc')}</p>
        </section>

        <section className="p-6 rounded-2xl bg-white border border-ajko-border">
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical size={22} className="text-ajko-purple" />
            <h2 className="text-xl font-semibold text-ajko-text">{t('about_research_title')}</h2>
          </div>
          <p className="text-ajko-muted leading-relaxed mb-4">{t('about_research_desc1')}</p>
          <p className="text-ajko-muted leading-relaxed">{t('about_research_desc2')}</p>
        </section>

        <section className="p-6 rounded-2xl bg-ajko-warning border border-ajko-warningBorder">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={22} className="text-ajko-warningText" />
            <h2 className="text-xl font-semibold text-ajko-warningText">{t('about_no_medical')}</h2>
          </div>
          <p className="text-ajko-warningText/80 leading-relaxed">{t('about_no_medical_desc')}</p>
        </section>

        <section className="p-6 rounded-2xl bg-white border border-ajko-border">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={22} className="text-ajko-purple" />
            <h2 className="text-xl font-semibold text-ajko-text">{t('about_supplier_title')}</h2>
          </div>
          <p className="text-ajko-muted leading-relaxed mb-4">{t('about_supplier_intro')}</p>
          <ul className="space-y-3 text-ajko-muted">
            {[t('about_supplier_1'), t('about_supplier_2'), t('about_supplier_3'), t('about_supplier_4'), t('about_supplier_5')].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle size={16} className="text-ajko-purple mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-6 rounded-2xl bg-white border border-ajko-border">
          <div className="flex items-center gap-2 mb-4">
            <Beaker size={22} className="text-ajko-purple" />
            <h2 className="text-xl font-semibold text-ajko-text">{t('about_storage_title')}</h2>
          </div>
          <p className="text-ajko-muted leading-relaxed mb-4">{t('about_storage_intro')}</p>
          <ul className="space-y-3 text-ajko-muted">
            {[t('about_storage_1'), t('about_storage_2'), t('about_storage_3'), t('about_storage_4'), t('about_storage_5')].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle size={16} className="text-ajko-purple mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-semibold transition-all"
        >
          <FlaskConical size={18} />
          {t('about_browse_cta')}
        </Link>
      </div>
    </div>
  )
}