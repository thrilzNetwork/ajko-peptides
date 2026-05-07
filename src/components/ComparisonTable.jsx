import React from 'react'
import { Check, X } from 'lucide-react'
import { useLang } from '../i18n'

const features = [
  'Verified Purity Standards',
  'Licensed Provider Network',
  'Research-Only Positioning',
  'Bilingual Support (EN/ES)',
  'No Pricing Displayed',
  'No Prescriptions Required',
  'Provider Location Search',
  'Compound Catalog by Category',
  'HPLC/MS Documentation',
  'Peer-Reviewed Provider Ratings',
]

export default function ComparisonTable() {
  const { t } = useLang()

  return (
    <section className="bg-ajko-light py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-ajko-text">
          {t('comparison_title') || 'Why Researchers Choose AJKO'}
        </h2>

        <div className="rounded-2xl bg-white border border-ajko-border overflow-hidden">
          <div className="grid grid-cols-[1fr_100px_100px] gap-4 px-5 py-4 bg-ajko-light border-b border-ajko-border text-sm font-semibold text-ajko-text">
            <div>Features</div>
            <div className="text-center text-ajko-purple">AJKO</div>
            <div className="text-center text-ajko-muted">Others</div>
          </div>

          {features.map((feat) => (
            <div
              key={feat}
              className="grid grid-cols-[1fr_100px_100px] gap-4 px-5 py-3.5 border-b border-ajko-border last:border-b-0 items-center"
            >
              <span className="text-sm text-ajko-text font-medium">{feat}</span>
              <div className="flex justify-center">
                <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Check size={16} className="text-emerald-600" />
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center">
                  <X size={16} className="text-red-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
