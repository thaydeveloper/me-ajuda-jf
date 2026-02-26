'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Report, Category, Urgency } from '@/lib/types'

interface UseReportsOptions {
  category?: Category | null
  urgency?: Urgency | null
}

export function useReports(options?: UseReportsOptions) {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)

  const fetchReports = useCallback(async () => {
    const supabase = createClient()
    let query = supabase
      .from('reports')
      .select('*')
      .neq('status', 'resolvido')
      .order('created_at', { ascending: false })
      .limit(500)

    if (options?.category) {
      query = query.eq('category', options.category)
    }
    if (options?.urgency) {
      query = query.eq('urgency', options.urgency)
    }

    const { data, error } = await query

    if (error) {
      console.error('Erro ao buscar pedidos:', error.code, error.message, error.details, error.hint)
    } else {
      setReports(data as Report[])
    }
    setLoading(false)
  }, [options?.category, options?.urgency])

  useEffect(() => {
    fetchReports()

    const supabase = createClient()
    const channel = supabase
      .channel('reports-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'reports' },
        (payload) => {
          const newReport = payload.new as Report
          setReports((prev) => [newReport, ...prev])
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'reports' },
        (payload) => {
          const updated = payload.new as Report
          setReports((prev) =>
            updated.status === 'resolvido'
              ? prev.filter((r) => r.id !== updated.id)
              : prev.map((r) => (r.id === updated.id ? updated : r))
          )
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchReports])

  return { reports, loading, refetch: fetchReports }
}
