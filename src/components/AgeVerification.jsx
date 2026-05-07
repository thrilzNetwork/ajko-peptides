import React, { useState, useEffect } from 'react'
import { X, AlertTriangle } from 'lucide-react'
import { useLang } from '../i18n'

export default function AgeVerification({ onVerified }) {
  const { t } = useLang()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const verified = localStorage.getItem('ajko-age-verified')
    if (!verified) setShow(true)
  }, [])

  const handleYes = () => {
    localStorage.setItem('ajko-age-verified', 'true')
    setShow(false)
    if (onVerified) onVerified()
  }

  const handleNo = () => {
    window.location.href = 'https://www.google.com'
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center animate-in fade-in zoom-in duration-200">
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-full bg-ajko-purpleLight">
            <AlertTriangle size={32} className="text-ajko-purple" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-ajko-text mb-2">{t('age_title')}</h2>
        <p className="text-ajko-muted mb-6 text-sm leading-relaxed">{t('age_desc')}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleYes}
            className="flex-1 px-6 py-3 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-semibold transition-colors"
          >
            {t('age_yes')}
          </button>
          <button
            onClick={handleNo}
            className="flex-1 px-6 py-3 rounded-xl border border-ajko-border text-ajko-text hover:bg-ajko-light font-medium transition-colors"
          >
            {t('age_no')}
          </button>
        </div>
        <p className="mt-4 text-xs text-ajko-muted/60">{t('age_footer')}</p>
      </div>
    </div>
  )
}
