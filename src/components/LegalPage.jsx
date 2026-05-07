import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'

export default function LegalPage({ page }) {
  const { t, lang } = useLang()

  const content = {
    terms: {
      title: t('legal_terms_title'),
      lastUpdated: 'May 6, 2026',
      sections: [
        { heading: t('terms_1_heading'), body: t('terms_1_body') },
        { heading: t('terms_2_heading'), body: t('terms_2_body') },
        { heading: t('terms_3_heading'), body: t('terms_3_body') },
        { heading: t('terms_4_heading'), body: t('terms_4_body') },
        { heading: t('terms_5_heading'), body: t('terms_5_body') },
        { heading: t('terms_6_heading'), body: t('terms_6_body') },
      ]
    },
    privacy: {
      title: t('legal_privacy_title'),
      lastUpdated: 'May 6, 2026',
      sections: [
        { heading: t('privacy_1_heading'), body: t('privacy_1_body') },
        { heading: t('privacy_2_heading'), body: t('privacy_2_body') },
        { heading: t('privacy_3_heading'), body: t('privacy_3_body') },
        { heading: t('privacy_4_heading'), body: t('privacy_4_body') },
        { heading: t('privacy_5_heading'), body: t('privacy_5_body') },
      ]
    },
    refund: {
      title: t('legal_refund_title'),
      lastUpdated: 'May 6, 2026',
      sections: [
        { heading: t('refund_1_heading'), body: t('refund_1_body') },
        { heading: t('refund_2_heading'), body: t('refund_2_body') },
        { heading: t('refund_3_heading'), body: t('refund_3_body') },
        { heading: t('refund_4_heading'), body: t('refund_4_body') },
      ]
    },
    shipping: {
      title: t('legal_shipping_title'),
      lastUpdated: 'May 6, 2026',
      sections: [
        { heading: t('shipping_1_heading'), body: t('shipping_1_body') },
        { heading: t('shipping_2_heading'), body: t('shipping_2_body') },
        { heading: t('shipping_3_heading'), body: t('shipping_3_body') },
        { heading: t('shipping_4_heading'), body: t('shipping_4_body') },
      ]
    },
  }

  const data = content[page] || content.terms

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="text-sm text-ajko-muted hover:text-ajko-text mb-6 inline-block">
        ← {t('back_home')}
      </Link>
      <h1 className="text-3xl font-bold text-ajko-text mb-1">{data.title}</h1>
      <p className="text-sm text-ajko-muted mb-8">
        {t('last_updated')}: {data.lastUpdated}
      </p>

      <div className="space-y-8">
        {data.sections.map((section, i) => (
          <div key={i}>
            <h2 className="text-lg font-semibold text-ajko-text mb-2">{section.heading}</h2>
            <p className="text-sm text-ajko-muted leading-relaxed whitespace-pre-line">{section.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 p-5 rounded-xl bg-ajko-warning border border-ajko-warningBorder">
        <p className="text-sm text-ajko-warningText font-semibold mb-1">{t('fda_disclaimer_heading')}</p>
        <p className="text-xs text-ajko-warningText/80 leading-relaxed">{t('fda_disclaimer_body')}</p>
      </div>
    </div>
  )
}
