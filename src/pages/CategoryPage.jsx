import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { peptides, categories } from '../data/peptides'
import { ArrowLeft, Tag, Beaker, ChevronRight, FlaskConical } from 'lucide-react'

export default function CategoryPage() {
  const { t, lang } = useLang()
  const { id } = useParams()
  const category = categories.find((c) => c.id === id)
  const catPeptides = peptides.filter((p) => p.category === id)

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-ajko-text">Category not found</h1>
        <Link to="/" className="text-ajko-purple hover:text-ajko-purpleHover mt-4 inline-block">
          ← {t('cat_back')}
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-ajko-muted hover:text-ajko-text mb-8">
        <ArrowLeft size={16} /> {t('cat_back')}
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-3">{lang === 'es' && category.nameEs ? category.nameEs : category.name}</h1>
        <p className="text-ajko-muted text-lg max-w-3xl">{lang === 'es' && category.descriptionEs ? category.descriptionEs : category.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {catPeptides.map((p) => (
          <Link
            key={p.id}
            to={`/peptide/${p.id}`}
            className="group flex flex-col p-5 rounded-2xl bg-white border border-ajko-border hover:border-ajko-purple hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <FlaskConical size={18} className="text-ajko-purple shrink-0" />
                <h3 className="font-semibold text-ajko-text group-hover:text-ajko-purple transition-colors">
                  {lang === 'es' && p.nameEs ? p.nameEs : p.name}
                </h3>
              </div>
              <ChevronRight size={18} className="text-ajko-muted group-hover:text-ajko-purple shrink-0 transition-colors" />
            </div>

            <p className="text-sm text-ajko-muted line-clamp-2 mb-4 flex-1">{lang === 'es' && p.descriptionEs ? p.descriptionEs : p.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {p.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-ajko-purpleLight text-ajko-purple text-xs font-medium">
                  <Tag size={10} /> {tag}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-ajko-border">
              <div className="flex items-center gap-1.5 text-xs text-ajko-muted">
                <Beaker size={12} />
                {p.available.length} {t('cat_forms')}{p.available.length > 1 ? t('cat_forms_plural') : ''} {t('cat_forms')}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}