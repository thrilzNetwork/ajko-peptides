import React from 'react'
import { Shield, Lock, Award, Zap, CheckCircle, FlaskConical } from 'lucide-react'

const badges = [
  { icon: Shield, label: 'HIPAA Compliant', title: 'Platform meets healthcare data protection standards' },
  { icon: Lock, label: '256-bit SSL', title: 'All data encrypted in transit with industry-standard encryption' },
  { icon: Award, label: 'NPI Verified', title: 'Only verified healthcare providers in our network' },
  { icon: Zap, label: '99.9% Uptime', title: 'Hosted on enterprise-grade cloud infrastructure' },
  { icon: CheckCircle, label: 'HPLC/MS Verified', title: 'Certificate of Analysis verified for every compound' },
  { icon: FlaskConical, label: 'Research-Grade', title: 'All products for in-vitro research use only' },
]

export default function TrustBadges() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-sm text-ajko-muted"
                title={badge.title}
              >
                <Icon size={18} className="text-ajko-purple" />
                <span className="font-medium">{badge.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
