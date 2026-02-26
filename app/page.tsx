'use client'

import Link from 'next/link'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useReports } from '@/hooks/useReports'
import { ReportCard } from '@/components/ReportCard'
import type { Category, Urgency } from '@/lib/types'
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/types'

const CATEGORIES: Category[] = [
  'resgate', 'abrigo', 'alimentos', 'agua',
  'roupas', 'medicamentos', 'voluntarios', 'limpeza', 'outros',
]

const URGENCIES: { value: Urgency; label: string }[] = [
  { value: 'critico', label: 'Critico' },
  { value: 'alto', label: 'Alto' },
  { value: 'medio', label: 'Medio' },
]

function HomeContent() {
  const searchParams = useSearchParams()
  const enviado = searchParams.get('enviado')

  const [filterCategory, setFilterCategory] = useState<Category | null>(null)
  const [filterUrgency, setFilterUrgency] = useState<Urgency | null>(null)

  const { reports, loading } = useReports({
    category: filterCategory,
    urgency: filterUrgency,
  })

  return (
    <main className="mx-auto max-w-md px-4 py-6">
      {/* Header */}
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-extrabold text-urgency-red-dark sm:text-3xl">
          JF SOS - Mapa de Ajuda
        </h1>
        <p className="mt-1 text-sm text-sos-muted">
          Pedidos de ajuda em tempo real - Juiz de Fora
        </p>
      </header>

      {/* Aviso de envio */}
      {enviado && (
        <div className="mb-4 rounded-lg bg-green-50 border border-green-200 p-3 text-center text-sm font-medium text-green-800">
          Pedido enviado! Ele ja esta visivel para todos.
        </div>
      )}

      {/* Botao principal */}
      <Link href="/novo" className="btn-urgency mb-6 block w-full text-center">
        + Novo Pedido de Ajuda
      </Link>

      {/* Filtro por urgencia */}
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          onClick={() => setFilterUrgency(null)}
          className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
            !filterUrgency ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          Todos
        </button>
        {URGENCIES.map((u) => (
          <button
            key={u.value}
            onClick={() => setFilterUrgency(filterUrgency === u.value ? null : u.value)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              filterUrgency === u.value ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {u.label}
          </button>
        ))}
      </div>

      {/* Filtro por categoria */}
      <div className="mb-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(filterCategory === cat ? null : cat)}
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              filterCategory === cat ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <span>{CATEGORY_ICONS[cat]}</span>
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Lista de reports */}
      {loading ? (
        <div className="py-12 text-center text-sm text-sos-muted">
          Carregando pedidos...
        </div>
      ) : reports.length === 0 ? (
        <div className="py-12 text-center text-sm text-sos-muted">
          Nenhum pedido encontrado.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium text-sos-muted">
            {reports.length} pedido{reports.length !== 1 && 's'} aberto{reports.length !== 1 && 's'}
          </p>
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </main>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-gray-400">Carregando...</div>}>
      <HomeContent />
    </Suspense>
  )
}
