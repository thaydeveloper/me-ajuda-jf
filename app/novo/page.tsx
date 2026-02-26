import Link from 'next/link'
import { ReportForm } from '@/components/ReportForm'

export default function NovoReportPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-800"
      >
        ← Voltar
      </Link>

      <h1 className="mb-1 text-2xl font-extrabold text-urgency-red-dark">
        Pedir Ajuda
      </h1>
      <p className="mb-6 text-sm text-sos-muted">
        Preencha rápido. Sua mensagem aparece em tempo real para todos.
      </p>

      <ReportForm />
    </main>
  )
}
