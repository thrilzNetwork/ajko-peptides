import React from 'react'
import { useLang } from '../i18n'
import { Globe } from 'lucide-react'

export default function LanguageToggle() {
  const { lang, setLang } = useLang()

  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-ajko-muted hover:text-ajko-purple hover:bg-ajko-purpleLight transition-colors"
      title={lang === 'en' ? 'Switch to Español' : 'Switch to English'}
    >
      <Globe size={16} />
      <span className="uppercase text-xs font-semibold">{lang}</span>
    </button>
  )
}