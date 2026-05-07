import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { Search, MapPin, Stethoscope, ArrowRight, CheckCircle, FlaskConical, Star } from 'lucide-react'

const mockProviders = [
  {
    id: 1,
    name: 'Metro Regenerative Medicine',
    city: 'Miami',
    state: 'FL',
    zip: '33131',
    type: 'Private Clinic',
    specialties: ['Peptide Therapy', 'Functional Medicine', 'HRT'],
    distance: '2.4 mi',
    rating: '4.96',
    reviews: '127'
  },
  {
    id: 2,
    name: 'Broward Wellness Institute',
    city: 'Fort Lauderdale',
    state: 'FL',
    zip: '33301',
    type: 'Health Center',
    specialties: ['Anti-Aging', 'Weight Management', 'Recovery'],
    distance: '18.7 mi',
    rating: '4.92',
    reviews: '340'
  },
  {
    id: 3,
    name: 'Palm Beach Longevity Center',
    city: 'West Palm Beach',
    state: 'FL',
    zip: '33401',
    type: 'Private Clinic',
    specialties: ['Longevity', 'Hormone Optimization', 'Cognitive Health'],
    distance: '42.3 mi',
    rating: '4.89',
    reviews: '215'
  },
]

export default function ProviderReferral() {
  const { t } = useLang()
  const [zip, setZip] = useState('')
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (!zip.trim()) return
    setLoading(true)
    setSearched(false)
    setTimeout(() => {
      setLoading(false)
      setSearched(true)
    }, 800)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ajko-purpleLight text-ajko-purple text-sm font-medium mb-6">
          <Stethoscope size={14} />
          {t('provider_badge')}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-4">{t('provider_title')}</h1>
        <p className="text-ajko-muted">{t('provider_desc')}</p>
      </div>

      <form onSubmit={handleSearch} className="max-w-lg mx-auto mb-12">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ajko-muted" />
            <input
              type="text"
              placeholder={t('provider_placeholder')}
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-ajko-border text-ajko-text placeholder-ajko-muted/50 focus:outline-none focus:border-ajko-purple focus:ring-1 focus:ring-ajko-purple transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-semibold transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <span className="animate-pulse">{t('provider_searching')}</span>
            ) : (
              <>
                <Search size={18} /> {t('provider_search')}
              </>
            )}
          </button>
        </div>
      </form>

      {searched && (
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-ajko-muted">
              {t('provider_showing')} {mockProviders.length} {t('provider_near')} <span className="text-ajko-text font-medium">{zip}</span>
            </p>
            <span className="text-xs text-ajko-muted/60">{t('provider_mock_note')}</span>
          </div>

          <div className="space-y-4">
            {mockProviders.map((provider) => (
              <div
                key={provider.id}
                className="p-5 rounded-2xl bg-white border border-ajko-border hover:border-ajko-purple hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-ajko-text">{provider.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-ajko-muted mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {provider.city}, {provider.state} {provider.zip}
                      </span>
                      <span className="flex items-center gap-1 text-ajko-purple">
                        <Star size={14} className="fill-current" />
                        {provider.rating} ({provider.reviews})
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-ajko-purple bg-ajko-purpleLight px-2.5 py-1 rounded-full shrink-0">
                    {provider.distance}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs font-medium text-ajko-muted bg-ajko-light px-2 py-1 rounded-md">{provider.type}</span>
                  {provider.specialties.map((s) => (
                    <span key={s} className="text-xs text-ajko-muted bg-ajko-light px-2 py-1 rounded-md">{s}</span>
                  ))}
                </div>

                <button className="w-full mt-2 py-2.5 rounded-xl border border-ajko-border hover:border-ajko-purple hover:text-ajko-purple text-sm font-medium text-ajko-muted transition-all flex items-center justify-center gap-2">
                  {t('provider_request')}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {!searched && !loading && (
        <div className="max-w-2xl mx-auto text-center py-12">
          <div className="inline-flex p-4 rounded-full bg-ajko-light border border-ajko-border mb-4">
            <Stethoscope size={32} className="text-ajko-muted" />
          </div>
          <p className="text-ajko-muted">{t('provider_empty_prompt')}</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {[
              { icon: CheckCircle, title: t('provider_empty_title'), desc: t('provider_empty_desc') },
              { icon: FlaskConical, title: t('provider_research_focus'), desc: t('provider_research_desc') },
              { icon: MapPin, title: t('provider_growing'), desc: t('provider_growing_desc') },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-white border border-ajko-border">
                <item.icon size={20} className="text-ajko-purple mb-2" />
                <h4 className="text-sm font-semibold text-ajko-text mb-1">{item.title}</h4>
                <p className="text-xs text-ajko-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}