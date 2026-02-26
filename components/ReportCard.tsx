'use client'

import type { Report } from '@/lib/types'
import { CATEGORY_LABELS, CATEGORY_ICONS, URGENCY_CONFIG } from '@/lib/types'

function timeAgo(dateStr: string): string {
  const now = Date.now()
  const diff = now - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'agora'
  if (mins < 60) return `${mins}min atrás`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h atrás`
  return `${Math.floor(hours / 24)}d atrás`
}

export function ReportCard({ report }: { report: Report }) {
  const urgency = URGENCY_CONFIG[report.urgency]
  const icon = CATEGORY_ICONS[report.category]
  const categoryLabel = CATEGORY_LABELS[report.category]

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label={categoryLabel}>
            {icon}
          </span>
          <span className="text-sm font-semibold text-gray-700">{categoryLabel}</span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${urgency.bg} ${urgency.color}`}
        >
          {urgency.label}
        </span>
      </div>

      <p className="mt-2 text-sm text-gray-800 line-clamp-3">{report.description}</p>

      <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-500">
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="font-medium">{report.location_name}</span>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
        <span className="text-xs text-gray-400">{timeAgo(report.created_at)}</span>
        {report.contact && (
          <a
            href={`tel:${report.contact.replace(/\D/g, '')}`}
            className="rounded-lg bg-green-600 px-3 py-1 text-xs font-bold text-white hover:bg-green-700"
          >
            Ligar
          </a>
        )}
      </div>
    </article>
  )
}
