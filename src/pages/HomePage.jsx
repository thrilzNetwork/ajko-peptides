import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { categories, peptides } from '../data/peptides'
import TrustBadges from '../components/TrustBadges'
import ComparisonTable from '../components/ComparisonTable'
import CompetitorTable from '../components/CompetitorTable'
import {
  FlaskConical, ShieldCheck, MapPin, Beaker, ArrowRight,
  Calendar, Users, Microscope, CheckCircle, ChevronRight,
  Star,  Quote, Zap, Heart, Activity, Brain, Timer, Scale, BookOpen
} from 'lucide-react'

const iconMap = { Scale, Heart, Zap, Timer, Activity, ShieldCheck, Brain, FlaskConical }

export default function HomePage() {
  const { t, lang } = useLang()
  const catName = (cat) => lang === 'es' && cat.nameEs ? cat.nameEs : cat.name
  const catDesc = (cat) => lang === 'es' && cat.descriptionEs ? cat.descriptionEs : cat.description
  const peptideName = (p) => lang === 'es' && p.nameEs ? p.nameEs : p.name
  const peptideDesc = (p) => lang === 'es' && p.descriptionEs ? p.descriptionEs : p.description

  const stats = [
    { icon: Beaker, label: t('trust_compounds'), sub: t('trust_compounds_sub') },
    { icon: ShieldCheck, label: t('trust_purity'), sub: t('trust_purity_sub') },
    { icon: Users, label: t('trust_count'), sub: t('trust_count_sub') },
    { icon: Microscope, label: t('trust_network'), sub: t('trust_network_sub') },
  ]

  const howItWorks = [
    {
      step: '1',
      title: t('how_step1_title'),
      desc: t('how_step1_desc'),
      cta: t('how_step1_cta'),
      link: '/',
    },
    {
      step: '2',
      title: t('how_step2_title'),
      desc: t('how_step2_desc'),
      cta: t('how_step2_cta'),
      link: '/',
    },
    {
      step: '3',
      title: t('how_step3_title'),
      desc: t('how_step3_desc'),
      cta: t('how_step3_cta'),
      link: '/connect',
    },
  ]

  const providers = [
    { name: 'Dr. Jennifer Herrera', title: lang === 'es' ? 'MD, Medicina Funcional' : 'MD, Functional Medicine', city: 'Miami, FL', rating: '4.96', reviews: '43', specialties: lang === 'es' ? ['Terapia de Péptidos', 'Longevidad', 'HRT'] : ['Peptide Therapy', 'Longevity', 'HRT'] },
    { name: 'Dr. Pinchieh Chiang', title: lang === 'es' ? 'DO, Medicina Regenerativa' : 'DO, Regenerative Medicine', city: 'Fort Lauderdale, FL', rating: '4.98', reviews: '706', specialties: lang === 'es' ? ['Recuperación', 'Anti-Envejecimiento', 'Salud Metabólica'] : ['Recovery', 'Anti-Aging', 'Metabolic Health'] },
    { name: 'Dr. Sarah Winston', title: lang === 'es' ? 'PA-C, Manejo de Peso' : 'PA-C, Weight Management', city: 'West Palm Beach, FL', rating: '4.89', reviews: '308', specialties: lang === 'es' ? ['Investigación GLP-1', 'Medicina de Obesidad'] : ['GLP-1 Research', 'Obesity Medicine'] },
    { name: 'Dr. Armaghan Azad', title: lang === 'es' ? 'MD, Endocrinología' : 'MD, Endocrinology', city: 'Austin, TX', rating: '4.95', reviews: '3904', specialties: lang === 'es' ? ['Optimización Hormonal', 'Protocolos de Péptidos'] : ['Hormone Optimization', 'Peptide Protocols'] },
    { name: 'Dr. Jeanne Bird', title: lang === 'es' ? 'PA, Salud Integrativa' : 'PA, Integrative Health', city: 'Scottsdale, AZ', rating: '4.96', reviews: '2103', specialties: lang === 'es' ? ['Inmunidad', 'Salud Cognitiva'] : ['Immunity', 'Cognitive Health'] },
    { name: 'Dr. Steven Winslow', title: lang === 'es' ? 'PA, Medicina Deportiva' : 'PA, Sports Medicine', city: 'Denver, CO', rating: '4.97', reviews: '3860', specialties: lang === 'es' ? ['Recuperación', 'Reparación Tisular', 'Rendimiento Atlético'] : ['Recovery', 'Tissue Repair', 'Athletic Performance'] },
  ]

  const testimonials = [
    { text: t('testimonial_1'), author: t('testimonial_1_author'), role: t('testimonial_1_role') },
    { text: t('testimonial_2'), author: t('testimonial_2_author'), role: t('testimonial_2_role') },
    { text: t('testimonial_3'), author: t('testimonial_3_author'), role: t('testimonial_3_role') },
  ]

  const faqs = [
    { q: t('faq_q1'), a: t('faq_a1') },
    { q: t('faq_q2'), a: t('faq_a2') },
    { q: t('faq_q3'), a: t('faq_a3') },
    { q: t('faq_q4'), a: t('faq_a4') },
    { q: t('faq_q5'), a: t('faq_a5') },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ajko-purpleLight text-ajko-purple text-sm font-medium mb-6">
              <FlaskConical size={14} />
              {t('hero_badge')}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ajko-text leading-[1.1] mb-6">
              {t('hero_title_1')}
              <br />
              <span className="text-gradient">{t('hero_title_2')}</span>
            </h1>
            <p className="text-lg text-ajko-muted mb-8 max-w-lg leading-relaxed">{t('hero_desc')}</p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/connect"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-semibold transition-colors shadow-lg shadow-ajko-purple/20"
              >
                {t('hero_cta_primary')}
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-ajko-border hover:border-ajko-purple text-ajko-text font-medium transition-colors"
              >
                {t('hero_cta_secondary')}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-ajko-purple/10 to-teal-300/10 rounded-3xl p-8 border border-ajko-border">
              <div className="grid grid-cols-2 gap-4">
                {categories.slice(0,4).map((cat) => {
                  const Icon = iconMap[cat.icon] || FlaskConical
                  return (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.id}`}
                      className="group p-5 rounded-2xl bg-white border border-ajko-border hover:border-ajko-purple hover:shadow-lg transition-all"
                    >
                      <div className="mb-3 inline-flex p-2.5 rounded-xl bg-ajko-purpleLight text-ajko-purple">
                        <Icon size={20} />
                      </div>
                      <h3 className="font-semibold text-ajko-text text-sm mb-1 group-hover:text-ajko-purple transition-colors">{catName(cat)}</h3>
                      <p className="text-xs text-ajko-muted line-clamp-2">{catDesc(cat)}</p>
                    </Link>
                  )
                })}
              </div>
              <Link to="/" className="mt-4 block text-center text-sm text-ajko-purple font-medium hover:underline">{t('hero_view_all')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-ajko-border bg-ajko-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white border border-ajko-border">
                  <s.icon size={20} className="text-ajko-purple" />
                </div>
                <div>
                  <p className="font-semibold text-ajko-text text-sm">{s.label}</p>
                  <p className="text-xs text-ajko-muted">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges — inspired by Blue Atlas pattern */}
      <TrustBadges />

      {/* Comparison Table */}
      <ComparisonTable />

      {/* Why AJKO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-4">{t('why_title')}</h2>
          <p className="text-ajko-muted max-w-2xl mx-auto">{t('why_subtitle')}</p>
        </div>

        <div className="bg-ajko-light rounded-3xl border border-ajko-border p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-ajko-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-ajko-purpleLight">
                    <ShieldCheck size={20} className="text-ajko-purple" />
                  </div>
                  <h3 className="font-semibold text-ajko-text">{t('why_purity_title')}</h3>
                </div>
                <p className="text-sm text-ajko-muted">{t('why_purity_desc')}</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-ajko-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-ajko-purpleLight">
                    <Users size={20} className="text-ajko-purple" />
                  </div>
                  <h3 className="font-semibold text-ajko-text">{t('why_provider_title')}</h3>
                </div>
                <p className="text-sm text-ajko-muted">{t('why_provider_desc')}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-ajko-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-ajko-purpleLight">
                    <FlaskConical size={20} className="text-ajko-purple" />
                  </div>
                  <h3 className="font-semibold text-ajko-text">{t('why_research_title')}</h3>
                </div>
                <p className="text-sm text-ajko-muted">{t('why_research_desc')}</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-ajko-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-ajko-purpleLight">
                    <MapPin size={20} className="text-ajko-purple" />
                  </div>
                  <h3 className="font-semibold text-ajko-text">{t('why_coverage_title')}</h3>
                </div>
                <p className="text-sm text-ajko-muted">{t('why_coverage_desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-ajko-light border-y border-ajko-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-4">{t('cat_title')}</h2>
            <p className="text-ajko-muted">{t('cat_subtitle')}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || FlaskConical
              const count = peptides.filter((p) => p.category === cat.id).length
              return (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  className="group relative p-6 rounded-2xl bg-white border border-ajko-border hover:border-ajko-purple hover:shadow-lg transition-all"
                >
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-ajko-purpleLight text-ajko-purple">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-semibold text-ajko-text mb-1 group-hover:text-ajko-purple transition-colors">{catName(cat)}</h3>
                  <p className="text-sm text-ajko-muted mb-3">{count} {t('cat_compounds')}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-ajko-purple">
                    {t('cat_explore')} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-4">{t('how_title')}</h2>
          <p className="text-ajko-muted">{t('how_subtitle')}</p>
        </div>

        <div className="space-y-16">
          {howItWorks.map((step, i) => (
            <div key={step.step} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <span className="inline-block px-3 py-1 rounded-full bg-ajko-purpleLight text-ajko-purple text-sm font-semibold mb-4">
                  {t(`how_step${step.step}_label`)}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-ajko-text mb-4">{step.title}</h3>
                <p className="text-ajko-muted mb-6 leading-relaxed">{step.desc}</p>
                <Link
                  to={step.link}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-medium transition-colors"
                >
                  {step.cta}
                  <ArrowRight size={16} />
                </Link>
              </div>
              <div className={`bg-ajko-light rounded-3xl border border-ajko-border p-8 flex items-center justify-center min-h-[280px] ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="text-center">
                  {i === 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {categories.slice(0,4).map((c) => {
                        const Icon = iconMap[c.icon] || FlaskConical
                        return (
                          <div key={c.id} className="p-4 rounded-xl bg-white border border-ajko-border text-center">
                            <Icon size={20} className="mx-auto mb-2 text-ajko-purple" />
                            <p className="text-xs font-medium text-ajko-text">{c.name}</p>
                          </div>
                        )
                      })}
                    </div>
                  )}
                  {i === 1 && (
                    <div className="space-y-3 w-full max-w-xs">
                      {peptides.slice(0,3).map((p) => (
                        <div key={p.id} className="p-3 rounded-xl bg-white border border-ajko-border flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-ajko-purpleLight"><FlaskConical size={14} className="text-ajko-purple" /></div>
                          <div className="text-left">
                            <p className="text-sm font-medium text-ajko-text">{peptideName(p)}</p>
                            <p className="text-xs text-ajko-muted">{p.available[0]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {i === 2 && (
                    <div className="text-center">
                      <div className="inline-flex p-4 rounded-full bg-ajko-purpleLight mb-4">
                        <MapPin size={32} className="text-ajko-purple" />
                      </div>
                      <p className="text-sm text-ajko-muted">{lang === 'es' ? 'Ingresa tu ubicación para encontrar socios cercanos' : 'Enter your location to find nearby partners'}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Providers */}
      <section className="bg-ajko-light border-y border-ajko-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-2">{t('providers_title')}</h2>
              <p className="text-ajko-muted">{t('providers_subtitle')}</p>
            </div>
            <Link
              to="/connect"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-ajko-border hover:border-ajko-purple text-ajko-text font-medium transition-colors"
            >
              {t('providers_view_all')}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {providers.map((doc) => (
              <div
                key={doc.name}
                className="flex-shrink-0 w-[280px] p-5 rounded-2xl bg-white border border-ajko-border hover:border-ajko-purple hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-full bg-ajko-purpleLight flex items-center justify-center text-ajko-purple font-bold text-lg">
                    {doc.name.split(' ').pop()[0]}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-ajko-purple">
                    <Star size={14} className="fill-current" />
                    {doc.rating}
                  </div>
                </div>
                <h3 className="font-semibold text-ajko-text mb-0.5">{doc.name}</h3>
                <p className="text-sm text-ajko-muted mb-1">{doc.title}</p>
                <div className="flex items-center gap-1 text-xs text-ajko-muted mb-3">
                  <MapPin size={12} /> {doc.city}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {doc.specialties.map((s) => (
                    <span key={s} className="px-2 py-1 rounded-md bg-ajko-light text-xs text-ajko-muted font-medium">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-4">{t('testimonials_title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((tItem) => (
            <div key={tItem.author} className="p-6 rounded-2xl bg-ajko-light border border-ajko-border">
              <Quote size={20} className="text-ajko-purple/40 mb-4" />
              <p className="text-ajko-text mb-6 leading-relaxed">"{tItem.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ajko-purpleLight flex items-center justify-center text-ajko-purple font-bold">
                  {tItem.author[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ajko-text">{tItem.author}</p>
                  <p className="text-xs text-ajko-muted">{tItem.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Preview */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-3">{t('blog_title')}</h2>
            <p className="text-lg text-ajko-muted max-w-2xl mx-auto">{t('blog_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Peptide Stability: How Temperature and Storage Conditions Affect Molecular Integrity', date: 'May 6, 2026', pillar: 'Storage & Handling' },
              { title: 'GLP-1 Receptor Agonists: Mechanisms and Current Research Directions', date: 'May 6, 2026', pillar: 'Research Applications' },
              { title: 'Peptide Testing Methods: How Researchers Verify Quality and Identity', date: 'April 30, 2026', pillar: 'Quality Testing' },
            ].map((post, i) => (
              <article key={i} className="rounded-2xl border border-ajko-border bg-ajko-light hover:shadow-md transition-shadow overflow-hidden">
                <div className="aspect-video bg-ajko-purpleLight flex items-center justify-center relative">
                  <BookOpen size={32} className="text-ajko-purple/30" />
                  <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-white/90 text-xs font-semibold text-ajko-purple">{post.pillar}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-ajko-muted mb-2">
                    <Calendar size={12} /> {post.date}
                  </div>
                  <h3 className="text-base font-semibold text-ajko-text mb-3 line-clamp-2">{post.title}</h3>
                  <Link to="/blog" className="text-sm font-medium text-ajko-purple">{t('blog_read_more')}</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-ajko-purple font-medium hover:gap-3 transition-all">
              {t('blog_topics')} (20) <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="bg-ajko-light py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-3">How AJKO Compares</h2>
            <p className="text-lg text-ajko-muted max-w-2xl mx-auto">A transparent look at how AJKO stacks up against leading research peptide platforms.</p>
          </div>
          <CompetitorTable />
          <p className="text-center text-xs text-ajko-muted mt-4">* Feature comparison based on publicly available information as of May 2026.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ajko-light border-y border-ajko-border py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-4">{t('faq_title')}</h2>
          </div>

          <FAQList items={faqs} t={t} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-ajko-dark to-teal-900 rounded-3xl p-10 lg:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t('cta_title')}</h2>
          <p className="text-indigo-200 mb-8 max-w-xl mx-auto">{t('cta_desc')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/connect"
              className="px-8 py-4 rounded-xl bg-white text-ajko-purple font-semibold hover:bg-indigo-50 transition-colors"
            >
              {t('cta_primary')}
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 rounded-xl border border-indigo-400 text-white font-medium hover:bg-white/10 transition-colors"
            >
              {t('cta_secondary')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function FAQList({ items, t }) {
  const [open, setOpen] = React.useState(0)
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl bg-white border border-ajko-border overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full flex items-center justify-between p-5 text-left"
          >
            <span className="font-medium text-ajko-text pr-4">{item.q}</span>
            <ChevronRight size={18} className={`text-ajko-muted shrink-0 transition-transform ${open === i ? 'rotate-90' : ''}`} />
          </button>
          {open === i && (
            <div className="px-5 pb-5">
              <p className="text-sm text-ajko-muted leading-relaxed">{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}