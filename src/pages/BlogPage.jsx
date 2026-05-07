import React from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n'
import { blogTitles, blogStrategy } from '../data/blogTitles'
import { ArrowRight, Calendar, BookOpen } from 'lucide-react'

const dummyPosts = blogTitles.slice(0, 6).map((title, i) => ({
  slug: `post-${i + 1}`,
  title,
  date: i < 3 ? 'May 6, 2026' : 'April 30, 2026',
  excerpt: `In this article, we explore the science behind ${title.toLowerCase()}. Researchers and laboratory professionals will find practical guidance on methodology, analytical techniques, and best practices for in-vitro studies.`,
  pillar: blogStrategy.contentPillars[i % blogStrategy.contentPillars.length],
  readTime: `${8 + (i % 5)} min read`,
}))

export default function BlogPage() {
  const { t } = useLang()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ajko-purpleLight text-ajko-purple text-sm font-medium mb-4">
          <BookOpen size={14} />
          {blogStrategy.postingFrequency}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-ajko-text mb-3">
          {t('blog_title')}
        </h1>
        <p className="text-lg text-ajko-muted max-w-2xl">
          {t('blog_subtitle')}
        </p>
      </div>

      {/* Strategy Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
        {blogStrategy.contentPillars.map((pillar, i) => (
          <div key={i} className="px-3 py-2 rounded-lg bg-ajko-light border border-ajko-border text-center">
            <span className="text-xs font-medium text-ajko-text">{pillar}</span>
          </div>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dummyPosts.map((post) => (
          <article key={post.slug} className="group rounded-2xl border border-ajko-border bg-white hover:shadow-lg transition-shadow overflow-hidden">
            <div className="aspect-[16/9] bg-ajko-purpleLight flex items-center justify-center relative">
              <BookOpen size={40} className="text-ajko-purple/30" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-xs font-semibold text-ajko-purple backdrop-blur-sm">
                {post.pillar}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 text-xs text-ajko-muted mb-3">
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {post.date}
                </span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-lg font-semibold text-ajko-text mb-2 group-hover:text-ajko-purple transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-ajko-muted leading-relaxed mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-ajko-purple group-hover:gap-2 transition-all">
                {t('blog_read_more')} <ArrowRight size={14} />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Write blog CTA */}
      <div className="mt-12 p-6 rounded-2xl bg-ajko-light border border-ajko-border text-center">
        <h3 className="text-lg font-semibold text-ajko-text mb-2">Want content like this for AJKO?</h3>
        <p className="text-sm text-ajko-muted mb-4">
          {blogStrategy.length} · {blogStrategy.postingFrequency} · {blogStrategy.contentAngle}
        </p>
        <p className="text-xs text-ajko-muted/70">
          All 20 titles are ready in <code>src/data/blogTitles.js</code>. Hire a research writer or use AI to flesh them out.
        </p>
      </div>
    </div>
  )
}
