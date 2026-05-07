import React from 'react'
import { Droplets, Thermometer, Calendar, AlertTriangle, Beaker, Info } from 'lucide-react'
import { useLang } from '../i18n'

export default function CompoundProfile({ profile }) {
  const { t } = useLang()

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-ajko-text mb-2">{t('compound_profile')}</h2>
      <p className="text-sm text-ajko-muted mb-6">{t('technical_specs')}</p>

      <div className="space-y-6">
        {/* Molecular Profile */}
        <div className="rounded-xl border border-ajko-border overflow-hidden">
          <div className="px-5 py-3 bg-ajko-light border-b border-ajko-border flex items-center gap-2">
            <Beaker size={18} className="text-ajko-purple" />
            <h3 className="text-sm font-semibold text-ajko-text uppercase tracking-wider">{t('molecular_profile')}</h3>
          </div>
          <div className="divide-y divide-ajko-border">
            {profile.molecular && Object.entries(profile.molecular).map(([key, val]) => (
              <div key={key} className="px-5 py-3 flex items-start justify-between gap-4">
                <span className="text-sm text-ajko-muted whitespace-nowrap">{key}</span>
                <span className="text-sm font-medium text-ajko-text text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Storage & Stability */}
        <div className="rounded-xl border border-ajko-border overflow-hidden">
          <div className="px-5 py-3 bg-ajko-light border-b border-ajko-border flex items-center gap-2">
            <Thermometer size={18} className="text-ajko-purple" />
            <h3 className="text-sm font-semibold text-ajko-text uppercase tracking-wider">{t('storage_stability')}</h3>
          </div>
          <div className="divide-y divide-ajko-border">
            {profile.storage && Object.entries(profile.storage).map(([key, val]) => (
              <div key={key} className="px-5 py-3 flex items-start justify-between gap-4">
                <span className="text-sm text-ajko-muted whitespace-nowrap">{key}</span>
                <span className="text-sm font-medium text-ajko-text text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Regulatory Status */}
        <div className="rounded-xl border border-ajko-border overflow-hidden">
          <div className="px-5 py-3 bg-ajko-light border-b border-ajko-border flex items-center gap-2">
            <AlertTriangle size={18} className="text-ajko-purple" />
            <h3 className="text-sm font-semibold text-ajko-text uppercase tracking-wider">{t('regulatory_status')}</h3>
          </div>
          <div className="divide-y divide-ajko-border">
            {profile.regulatory && Object.entries(profile.regulatory).map(([key, val]) => (
              <div key={key} className="px-5 py-3 flex items-start justify-between gap-4">
                <span className="text-sm text-ajko-muted whitespace-nowrap">{key}</span>
                <span className="text-sm font-medium text-ajko-text text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
