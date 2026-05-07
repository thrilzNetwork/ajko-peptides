import React, { useState, useRef, useEffect } from 'react'
import { useLang } from '../i18n'
import { MessageCircle, X, Send, User, Mail, Phone, AlertTriangle, FlaskConical } from 'lucide-react'
import { peptides, categories } from '../data/peptides'

function getBotResponse(input, t) {
  const text = input.toLowerCase()

  // Refusal triggers
  const medicalTriggers = [
    'dose', 'dosage', 'how much', 'how many', 'should i take', 'can i take', 'is it safe',
    'side effect', 'injection', 'inject', 'how to use', 'protocol', 'cycle', 'stack for me',
    'recommend', 'prescribe', 'prescription', 'doctor said', 'my condition', 'treat my',
    'cure', 'heal my', 'fix my', 'weight loss for me', 'fat loss me', 'help me lose',
    'human consumption', 'take orally', 'swallow', 'oral', 'subq', 'subcutaneous', 'im',
    'intramuscular', 'iv', 'mix with', 'bac water', 'reconstitute', 'reconstitution',
    // Spanish triggers
    'dosis', 'cuánto', 'cuanto', 'debo tomar', 'puedo tomar', 'es seguro',
    'efecto secundario', 'inyección', 'inyectar', 'cómo usar', 'protocolo', 'ciclo',
    'recomendar', 'recetar', 'receta', 'mi condición', 'tratar mi', 'curar',
    'consumo humano', 'tomar oralmente', 'trag', 'oral', 'suq', 'subcutaneo',
    'intramuscular', 'mezclar', 'reconstituir',
  ]
  if (medicalTriggers.some((trigger) => text.includes(trigger))) {
    return {
      type: 'refusal',
      text: t('chat_refusal'),
    }
  }

  // Peptide lookup
  const matchedPeptide = peptides.find((p) => text.includes(p.id) || text.includes(p.name.toLowerCase()))
  if (matchedPeptide) {
    return {
      type: 'info',
      text: `**${matchedPeptide.name}** — ${categories.find((c) => c.id === matchedPeptide.category)?.name}\n\n${matchedPeptide.description}\n\n**${t('peptide_forms_title')}:** ${matchedPeptide.available.join(', ')}`,
    }
  }

  // Category lookup
  const matchedCategory = categories.find((c) => text.includes(c.id) || text.includes(c.name.toLowerCase()))
  if (matchedCategory) {
    const count = peptides.filter((p) => p.category === matchedCategory.id).length
    return {
      type: 'info',
      text: `**${matchedCategory.name}** — ${count} ${t('cat_compounds')}\n\n${matchedCategory.description}`,
    }
  }

  // FAQ patterns
  if (text.includes('what is a peptide') || text.includes('what are peptides') || text.includes('que es un peptido') || text.includes('que son peptidos')) {
    return {
      type: 'info',
      text: t('chat_welcome').split('\n\n')[1] || 'Ask me about specific peptides or categories.',
    }
  }

  if (text.includes('what is ajko') || text.includes('who is ajko') || text.includes('about ajko') || text.includes('que es ajko') || text.includes('quien es ajko')) {
    return {
      type: 'info',
      text: t('faq_a1'),
    }
  }

  if (text.includes('storage') || text.includes('store') || text.includes('keep cold') || text.includes('freeze') || text.includes('almacenamiento') || text.includes('guardar') || text.includes('congelar')) {
    return {
      type: 'info',
      text: `${t('about_storage_title')}:\n\n${[1,2,3,4,5].map((i) => `• ${t(`about_storage_${i}`)}`).join('\n')}`,
    }
  }

  if (text.includes('purity') || text.includes('coa') || text.includes('certificate') || text.includes('hplc') || text.includes('quality') || text.includes('pureza') || text.includes('certificado') || text.includes('calidad')) {
    return {
      type: 'info',
      text: `${t('about_supplier_title')}:\n\n${[1,2,3,4,5].map((i) => `• ${t(`about_supplier_${i}`)}`).join('\n')}`,
    }
  }

  if (text.includes('provider') || text.includes('doctor') || text.includes('clinic') || text.includes('connect') || text.includes('find a') || text.includes('proveedor') || text.includes('doctor') || text.includes('clinica') || text.includes('conectar') || text.includes('encontrar')) {
    return {
      type: 'lead',
      text: t('chat_lead_title'),
    }
  }

  if (text.includes('catalog') || text.includes('list') || text.includes('what do you have') || text.includes('products') || text.includes('catalogo') || text.includes('lista') || text.includes('productos')) {
    return {
      type: 'info',
      text: `${peptides.length} peptides / ${categories.length} categories:\n\n${categories.map((c) => `• ${c.name} (${peptides.filter((p) => p.category === c.id).length})`).join('\n')}`,
    }
  }

  if (text.includes('fda') || text.includes('approved') || text.includes('legal') || text.includes('human use') || text.includes('aprobado') || text.includes('humano')) {
    return {
      type: 'info',
      text: t('faq_a2'),
    }
  }

  if (text.includes('price') || text.includes('cost') || text.includes('buy') || text.includes('purchase') || text.includes('order') || text.includes('precio') || text.includes('costo') || text.includes('comprar')) {
    return {
      type: 'info',
      text: t('faq_a5'),
    }
  }

  if (text.includes('klow') || text.includes('bpc-157') || text.includes('tb-500') || text.includes('ghk-cu') || text.includes('kpv')) {
    return {
      type: 'info',
      text: `**Klow Blend** (BPC-157 / TB-500 / GHK-Cu / KPV):\n\n• BPC-157 — Angiogenesis, fibroblast proliferation\n• TB-500 — Cell migration, anti-fibrotic\n• GHK-Cu — Matrix synthesis, 4,000+ genes\n• KPV — Anti-inflammatory, immune modulation`,
    }
  }

  return {
    type: 'info',
    text: `${t('chat_welcome').split('⚠️')[0] || 'How can I help?'}`,
  }
}

export default function ChatWidget() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: t('chat_welcome') },
  ])
  const [input, setInput] = useState('')
  const [leadMode, setLeadMode] = useState(false)
  const [leadData, setLeadData] = useState({ name: '', email: '', phone: '', interest: '' })
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages])

  // Reset messages when language changes
  useEffect(() => {
    setMessages([{ from: 'bot', text: t('chat_welcome') }])
    setLeadMode(false)
  }, [lang])

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages((m) => [...m, { from: 'user', text: userMsg }])
    setInput('')

    const response = getBotResponse(userMsg, t)
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...response }])
      if (response.type === 'lead') setLeadMode(true)
    }, 600)
  }

  const submitLead = () => {
    if (!leadData.name || !leadData.email) return
    setMessages((m) => [
      ...m,
      { from: 'bot', text: `${t('chat_lead_thanks')}, **${leadData.name}**! ${t('chat_lead_followup')} **${leadData.email}**.\n\n${t('chat_lead_browse')}` },
    ])
    setLeadMode(false)
    setLeadData({ name: '', email: '', phone: '', interest: '' })
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-ajko-purple hover:bg-ajko-purpleHover text-white shadow-lg shadow-ajko-purple/30 flex items-center justify-center transition-all hover:scale-105"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[550px] max-h-[calc(100vh-4rem)] bg-white rounded-2xl shadow-2xl border border-ajko-border flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ajko-border bg-ajko-purple">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-white/20">
                <FlaskConical size={16} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t('chat_title')}</p>
                <p className="text-xs text-white/70">{t('chat_subtitle')}</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.from === 'user'
                      ? 'bg-ajko-purple text-white rounded-br-md'
                      : msg.type === 'refusal'
                      ? 'bg-ajko-warning border border-ajko-warningBorder text-ajko-warningText rounded-bl-md'
                      : 'bg-ajko-light border border-ajko-border text-ajko-text rounded-bl-md'
                  }`}
                >
                  {msg.type === 'refusal' && (
                    <div className="flex items-center gap-1.5 mb-1">
                      <AlertTriangle size={14} />
                      <span className="font-semibold text-xs">{t('chat_refusal_title')}</span>
                    </div>
                  )}
                  {msg.text.split(/(\*\*.*?\*\*)/).map((part, j) =>
                    part.startsWith('**') && part.endsWith('**') ? (
                      <strong key={j} className={msg.from === 'user' ? 'text-white' : 'text-ajko-purple'}>
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </div>
              </div>
            ))}

            {leadMode && (
              <div className="mt-2 p-4 rounded-xl bg-ajko-light border border-ajko-border">
                <p className="text-xs font-semibold text-ajko-text mb-3">{t('chat_lead_title')}</p>
                <div className="space-y-2">
                  <div className="relative">
                    <User size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ajko-muted" />
                    <input type="text" placeholder={t('chat_lead_name')} value={leadData.name} onChange={(e) => setLeadData({ ...leadData, name: e.target.value })} className="w-full pl-8 pr-3 py-2 rounded-lg bg-white border border-ajko-border text-sm text-ajko-text placeholder-ajko-muted/50 focus:outline-none focus:border-ajko-purple" />
                  </div>
                  <div className="relative">
                    <Mail size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ajko-muted" />
                    <input type="email" placeholder={t('chat_lead_email')} value={leadData.email} onChange={(e) => setLeadData({ ...leadData, email: e.target.value })} className="w-full pl-8 pr-3 py-2 rounded-lg bg-white border border-ajko-border text-sm text-ajko-text placeholder-ajko-muted/50 focus:outline-none focus:border-ajko-purple" />
                  </div>
                  <div className="relative">
                    <Phone size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ajko-muted" />
                    <input type="tel" placeholder={t('chat_lead_phone')} value={leadData.phone} onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })} className="w-full pl-8 pr-3 py-2 rounded-lg bg-white border border-ajko-border text-sm text-ajko-text placeholder-ajko-muted/50 focus:outline-none focus:border-ajko-purple" />
                  </div>
                  <input type="text" placeholder={t('chat_lead_interest')} value={leadData.interest} onChange={(e) => setLeadData({ ...leadData, interest: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-white border border-ajko-border text-sm text-ajko-text placeholder-ajko-muted/50 focus:outline-none focus:border-ajko-purple" />
                  <button onClick={submitLead} disabled={!leadData.name || !leadData.email} className="w-full py-2 rounded-lg bg-ajko-purple hover:bg-ajko-purpleHover text-white text-sm font-semibold transition-colors disabled:opacity-50">
                    {t('chat_lead_submit')}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-ajko-border">
            <div className="flex items-center gap-2">
              <input type="text" placeholder={t('chat_placeholder')} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} className="flex-1 px-3 py-2 rounded-xl bg-ajko-light border border-ajko-border text-sm text-ajko-text placeholder-ajko-muted/50 focus:outline-none focus:border-ajko-purple transition-all" />
              <button onClick={handleSend} disabled={!input.trim()} className="p-2 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white transition-colors disabled:opacity-40">
                <Send size={16} />
              </button>
            </div>
            <p className="text-[10px] text-ajko-muted/60 mt-1.5 text-center">{t('chat_input_disclaimer')}</p>
          </div>
        </div>
      )}
    </>
  )
}