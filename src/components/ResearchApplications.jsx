import React from 'react'
import { Beaker, Target, Shield } from 'lucide-react'
import { useLang } from '../i18n'

export default function ResearchApplications({ applications }) {
  const { t } = useLang()

  const iconMap = { Beaker, Target, Shield }

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-ajko-text mb-2">{t('research_applications')}</h2>
      <p className="text-sm text-ajko-muted mb-6">{t('areas_of_investigation')}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {applications.map((app, i) => {
          const Icon = iconMap[app.icon] || Beaker
          return (
            <div key={i} className="p-5 rounded-xl bg-white border border-ajko-border hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-ajko-purpleLight">
                  <Icon size={18} className="text-ajko-purple" />
                </div>
                <span className="text-xs font-semibold text-ajko-purple uppercase tracking-wider">{app.label}</span>
              </div>
              <h3 className="text-base font-semibold text-ajko-text mb-1">{app.title}</h3>
              <p className="text-sm text-ajko-muted leading-relaxed">{app.desc}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
