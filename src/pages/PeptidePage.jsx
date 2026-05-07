import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { peptides, categories } from '../data/peptides'
import { ArrowLeft, Tag, Beaker, AlertTriangle, FlaskConical, ExternalLink } from 'lucide-react'
import StarRating from '../components/StarRating'
import ProductTrustBadges from '../components/ProductTrustBadges'
import ResearchApplications from '../components/ResearchApplications'
import CompoundProfile from '../components/CompoundProfile'

export default function PeptidePage() {
  const { t, lang } = useLang()
  const { id } = useParams()
  const peptide = peptides.find((p) => p.id === id)

  if (!peptide) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ajko-text">{t('peptide_not_found')}</h1>
        <Link to="/" className="text-ajko-purple hover:text-ajko-purpleHover mt-4 inline-block">
          ← {t('peptide_back')}
        </Link>
      </div>
    )
  }

  const category = categories.find((c) => c.id === peptide.category)

  // Build compound profile from peptide data
  const profile = {
    molecular: {
      'Sequence': peptide.sequence || t('na'),
      'Molecular Formula': peptide.formula || t('na'),
      'Molecular Weight': peptide.molecularWeight || t('na'),
      'Appearance': peptide.appearance || t('na'),
    },
    storage: {
      [t('storage_stability')]: peptide.storageLyophilized || t('na'),
      'Storage (Post-Reconstitution)': peptide.storageReconstituted || t('na'),
      'Shelf Life': peptide.shelfLife || t('na'),
      'Sensitivity Notes': peptide.sensitivity || t('na'),
    },
    regulatory: {
      'FDA Status': peptide.fdaStatus || t('na'),
      'WADA Classification': peptide.wadaStatus || t('na'),
    },
  }

  // Build research applications from peptide tags
  const applications = peptide.applications || [
    { icon: 'Beaker', label: t('peptide_tag_research'), title: `${peptide.name} Research Protocols`, desc: peptide.description.slice(0, 180) + '...' },
    { icon: 'Target', label: t('peptide_tag_mechanism'), title: 'Mechanism of Action Studies', desc: `Investigating the molecular pathways and receptor interactions of ${peptide.name} in preclinical models.` },
    { icon: 'Shield', label: t('peptide_tag_safety'), title: 'Safety & Characterization', desc: 'Third-party analytical verification including HPLC/MS for purity, identity, and structural integrity.' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-ajko-muted">
          <li><Link to="/" className="hover:text-ajko-purple uppercase tracking-wider font-medium">{t('back_home')}</Link></li>
          <li>/</li>
          <li><Link to={`/category/${peptide.category}`} className="hover:text-ajko-purple uppercase tracking-wider font-medium">{(lang === 'es' && category?.nameEs ? category?.nameEs : category?.name) || t('peptide_back')}</Link></li>
          <li>/</li>
          <li className="text-ajko-text font-medium uppercase tracking-wider">{peptide.name}</li>
        </ol>
      </nav>

      {/* Research Use Only Alert */}
      <div className="mb-8 p-4 rounded-xl bg-ajko-warning border border-ajko-warningBorder flex items-start gap-3">
        <AlertTriangle size={20} className="text-ajko-warningText shrink-0 mt-0.5" />
        <div className="text-sm text-ajko-warningText">
          <span className="font-semibold">{t('peptide_alert')}</span> {t('peptide_alert_desc')}
        </div>
      </div>

      {/* Product Header */}
      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        {/* Product Image Placeholder */}
        <div className="lg:w-2/5">
          <div className="aspect-[3/4] rounded-2xl bg-ajko-purpleLight border border-ajko-border flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-ajko-purple/10 to-ajko-teal/10" />
            <FlaskConical size={64} className="text-ajko-purple/30 relative z-10" />
            <span className="absolute bottom-4 left-4 px-3 py-1 bg-ajko-purple/80 text-white text-xs font-semibold rounded-full uppercase tracking-wide">
              {t('peptide_alert')}
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:w-3/5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold text-ajko-purple uppercase tracking-wider">
              {(lang === 'es' && category?.nameEs ? category?.nameEs : category?.name)}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-2">
            {lang === 'es' && peptide.nameEs ? peptide.nameEs : peptide.name}
          </h1>
          <StarRating rating={4.9} reviews="21" size={16} />

          <p className="text-ajko-muted text-sm leading-relaxed mt-4 mb-6">
            {lang === 'es' && peptide.descriptionEs ? peptide.descriptionEs : peptide.description}
          </p>

          <ProductTrustBadges />

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-ajko-text mb-3">{t('peptide_forms_title')}</h3>
            <div className="flex flex-wrap gap-2">
              {peptide.available.map((form) => (
                <span key={form} className="px-3 py-1.5 rounded-lg bg-ajko-light border border-ajko-border text-sm font-mono text-ajko-text">
                  {form}
                </span>
              ))}
            </div>
          </div>

          <Link
            to="/connect"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-semibold transition-all shadow-lg shadow-ajko-purple/20"
          >
            {t('peptide_connect_cta')}
            <ExternalLink size={16} />
          </Link>

          <div className="mt-4 flex items-center gap-4 text-xs text-ajko-muted">
            <span className="flex items-center gap-1">
              <Beaker size={14} /> {t('badge_quality')}
            </span>
            <span className="flex items-center gap-1">
              <Tag size={14} /> {t('badge_shipping')}
            </span>
          </div>
        </div>
      </div>

      <hr className="border-ajko-border mb-8" />

      {/* Research Applications */}
      <ResearchApplications applications={applications} />

      <hr className="border-ajko-border mb-8" />

      {/* Compound Profile */}
      <CompoundProfile profile={profile} />

      {/* Connect CTA */}
      <div className="mb-8 p-6 rounded-2xl bg-ajko-light border border-ajko-border">
        <h2 className="text-lg font-semibold text-ajko-text mb-3">{t('peptide_interest_title')}</h2>
        <p className="text-sm text-ajko-muted mb-4">{t('peptide_interest_desc')}</p>
        <Link
          to="/connect"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ajko-purple hover:bg-ajko-purpleHover text-white font-medium transition-all"
        >
          {t('peptide_connect_cta')}
          <ExternalLink size={16} />
        </Link>
      </div>

      {/* Disclaimer */}
      <div className="p-5 rounded-xl bg-ajko-light border border-ajko-border text-xs text-ajko-muted leading-relaxed">
        <strong className="text-ajko-text">{t('peptide_disclaimer')}</strong> {t('peptide_disclaimer_text')}
      </div>
    </div>
  )
}
