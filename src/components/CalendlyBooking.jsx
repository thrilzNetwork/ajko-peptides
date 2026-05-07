import React, { useEffect } from 'react'

export default function CalendlyBooking() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-ajko-text mb-3">Book a Call</h2>
        <p className="text-ajko-muted max-w-xl mx-auto">
          Schedule a free consultation with our team to learn how AJKO Group can support your research or clinical needs.
        </p>
      </div>
      <div
        className="rounded-2xl border border-ajko-border overflow-hidden"
        style={{ minHeight: '700px' }}
      >
        <div
          className="calendly-inline-widget"
          data-url="https://calendly.com/your-link"
          style={{ minWidth: '320px', height: '700px' }}
        />
      </div>
    </section>
  )
}
