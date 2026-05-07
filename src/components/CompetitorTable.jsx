import React from 'react'
import { Check, X } from 'lucide-react'
import { useLang } from '../i18n'

export default function CompetitorTable() {
  const { t } = useLang()

  const rows = [
    { feature: t('comp_ecommerce'), ajko: false, ghostlabz: true, blueAtlas: true },
    { feature: t('comp_pricing'), ajko: false, ghostlabz: true, blueAtlas: true },
    { feature: t('comp_chatbot'), ajko: true, ghostlabz: false, blueAtlas: false },
    { feature: t('comp_blog'), ajko: false, ghostlabz: true, blueAtlas: false },
    { feature: t('comp_age_gate'), ajko: true, ghostlabz: true, blueAtlas: false },
    { feature: t('comp_provider_dir'), ajko: true, ghostlabz: false, blueAtlas: false },
    { feature: t('comp_star_ratings'), ajko: false, ghostlabz: true, blueAtlas: false },
    { feature: t('comp_coa'), ajko: false, ghostlabz: true, blueAtlas: true },
    { feature: t('comp_llms_txt'), ajko: true, ghostlabz: false, blueAtlas: true },
    { feature: t('comp_schema_markup'), ajko: false, ghostlabz: true, blueAtlas: true },
    { feature: t('comp_bilingual'), ajko: true, ghostlabz: false, blueAtlas: false },
    { feature: t('comp_perpetual_sale'), ajko: false, ghostlabz: true, blueAtlas: false },
  ]

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-ajko-border">
            <th className="text-left px-4 py-3 font-semibold text-ajko-text">{t('comp_feature')}</th>
            <th className="text-center px-4 py-3 font-semibold text-ajko-purple">{t('comp_ajko')}</th>
            <th className="text-center px-4 py-3 font-semibold text-ajko-text">GhostLabz</th>
            <th className="text-center px-4 py-3 font-semibold text-ajko-text">Blue Atlas</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-ajko-border hover:bg-ajko-light transition-colors">
              <td className="px-4 py-3 text-ajko-text">{row.feature}</td>
              <td className="px-4 py-3 text-center">
                {row.ajko ? <Check size={18} className="mx-auto text-green-600" /> : <X size={18} className="mx-auto text-red-400" />}
              </td>
              <td className="px-4 py-3 text-center">
                {row.ghostlabz ? <Check size={18} className="mx-auto text-green-600" /> : <X size={18} className="mx-auto text-red-400" />}
              </td>
              <td className="px-4 py-3 text-center">
                {row.blueAtlas ? <Check size={18} className="mx-auto text-green-600" /> : <X size={18} className="mx-auto text-red-400" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
