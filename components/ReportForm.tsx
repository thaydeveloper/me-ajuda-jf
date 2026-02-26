'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Category, Urgency } from '@/lib/types'
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/types'

const CATEGORIES: Category[] = [
  'resgate', 'abrigo', 'alimentos', 'agua',
  'roupas', 'medicamentos', 'voluntarios', 'limpeza', 'outros',
]

const URGENCIES: { value: Urgency; label: string; color: string }[] = [
  { value: 'critico', label: 'CRÍTICO - Risco de vida', color: 'border-red-600 bg-red-50 text-red-700 peer-checked:bg-red-600 peer-checked:text-white' },
  { value: 'alto', label: 'ALTO - Urgente', color: 'border-orange-500 bg-orange-50 text-orange-700 peer-checked:bg-orange-500 peer-checked:text-white' },
  { value: 'medio', label: 'MÉDIO - Precisa de ajuda', color: 'border-yellow-500 bg-yellow-50 text-yellow-700 peer-checked:bg-yellow-500 peer-checked:text-white' },
]

export function ReportForm() {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [category, setCategory] = useState<Category | ''>('')
  const [urgency, setUrgency] = useState<Urgency | ''>('')
  const [description, setDescription] = useState('')
  const [locationName, setLocationName] = useState('')
  const [contact, setContact] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!category || !urgency || !description.trim() || !locationName.trim()) {
      setError('Preencha todos os campos obrigatórios.')
      return
    }

    setSubmitting(true)

    const supabase = createClient()
    const { error: insertError } = await supabase.from('reports').insert({
      category,
      urgency,
      description: description.trim(),
      location_name: locationName.trim(),
      contact: contact.trim() || null,
      status: 'aberto',
    })

    if (insertError) {
      console.error(insertError)
      setError('Erro ao enviar. Tente novamente.')
      setSubmitting(false)
      return
    }

    router.push('/?enviado=1')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Categoria */}
      <fieldset>
        <legend className="mb-2 text-sm font-bold text-gray-700">O que precisa? *</legend>
        <div className="grid grid-cols-3 gap-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="cursor-pointer">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={category === cat}
                onChange={() => setCategory(cat)}
                className="peer sr-only"
              />
              <div className="flex flex-col items-center gap-1 rounded-lg border-2 border-gray-200 p-2 text-center transition-all peer-checked:border-red-500 peer-checked:bg-red-50">
                <span className="text-xl">{CATEGORY_ICONS[cat]}</span>
                <span className="text-xs font-medium">{CATEGORY_LABELS[cat]}</span>
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Urgência */}
      <fieldset>
        <legend className="mb-2 text-sm font-bold text-gray-700">Nível de urgência *</legend>
        <div className="flex flex-col gap-2">
          {URGENCIES.map((u) => (
            <label key={u.value} className="cursor-pointer">
              <input
                type="radio"
                name="urgency"
                value={u.value}
                checked={urgency === u.value}
                onChange={() => setUrgency(u.value)}
                className="peer sr-only"
              />
              <div className={`rounded-lg border-2 px-4 py-2.5 text-center text-sm font-bold transition-all ${u.color}`}>
                {u.label}
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Local */}
      <div>
        <label htmlFor="location" className="mb-1 block text-sm font-bold text-gray-700">
          Local / Bairro / Endereço *
        </label>
        <input
          id="location"
          type="text"
          value={locationName}
          onChange={(e) => setLocationName(e.target.value)}
          placeholder="Ex: Rua X, Bairro Y"
          className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-sm focus:border-red-500 focus:outline-none"
        />
      </div>

      {/* Descrição */}
      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-bold text-gray-700">
          Descreva a situação *
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="O que está acontecendo? Quantas pessoas? O que mais precisa?"
          rows={4}
          className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-sm focus:border-red-500 focus:outline-none"
        />
      </div>

      {/* Contato */}
      <div>
        <label htmlFor="contact" className="mb-1 block text-sm font-bold text-gray-700">
          Telefone para contato
        </label>
        <input
          id="contact"
          type="tel"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="(32) 99999-9999"
          className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-sm focus:border-red-500 focus:outline-none"
        />
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-urgency disabled:opacity-50"
      >
        {submitting ? 'Enviando...' : 'Enviar Pedido de Ajuda'}
      </button>
    </form>
  )
}
