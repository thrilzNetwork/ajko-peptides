import React from 'react'
import { FlaskConical, Thermometer, ShieldCheck, Award } from 'lucide-react'
import { useLang } from '../i18n'

export default function ProductTrustBadges() {
  const { t } = useLang()

  const badges = [
    { icon: FlaskConical, label: t('badge_third_party'), sub: t('badge_quality') },
    { icon: ShieldCheck, label: t('badge_purity'), sub: t('badge_qc') },
    { icon: Award, label: t('badge_shipping'), sub: t('badge_fast') },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
      {badges.map((b, i) => {
        const Icon = b.icon
        return (
          <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-ajko-light border border-ajko-border">
            <div className="p-2 rounded-lg bg-ajko-purpleLight">
              <Icon size={18} className="text-ajko-purple" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ajko-text leading-tight">{b.label}</p>
              <p className="text-xs text-ajko-muted">{b.sub}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
