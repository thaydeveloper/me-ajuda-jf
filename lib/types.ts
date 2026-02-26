export type Urgency = 'critico' | 'alto' | 'medio'

export type Category =
  | 'resgate'
  | 'abrigo'
  | 'alimentos'
  | 'agua'
  | 'roupas'
  | 'medicamentos'
  | 'voluntarios'
  | 'limpeza'
  | 'outros'

export type ReportStatus = 'aberto' | 'em_andamento' | 'resolvido'

export interface Report {
  id: string
  created_at: string
  category: Category
  description: string
  location_name: string
  district: string | null
  reference: string | null
  lat: number | null
  lng: number | null
  urgency: Urgency
  contact: string | null
  status: ReportStatus
}

export const CATEGORY_LABELS: Record<Category, string> = {
  resgate: 'Resgate',
  abrigo: 'Abrigo',
  alimentos: 'Alimentos',
  agua: 'Água',
  roupas: 'Roupas',
  medicamentos: 'Medicamentos',
  voluntarios: 'Voluntários',
  limpeza: 'Limpeza',
  outros: 'Outros',
}

export const CATEGORY_ICONS: Record<Category, string> = {
  resgate: '🚨',
  abrigo: '🏠',
  alimentos: '🍞',
  agua: '💧',
  roupas: '👕',
  medicamentos: '💊',
  voluntarios: '🤝',
  limpeza: '🧹',
  outros: '📋',
}

export const URGENCY_CONFIG: Record<Urgency, { label: string; color: string; bg: string; hex: string }> = {
  critico: { label: 'CRÍTICO', color: 'text-white', bg: 'bg-red-600', hex: '#DC2626' },
  alto:    { label: 'ALTO',    color: 'text-white', bg: 'bg-orange-500', hex: '#F97316' },
  medio:   { label: 'MÉDIO',  color: 'text-yellow-900', bg: 'bg-yellow-400', hex: '#EAB308' },
}

// Bairros de Juiz de Fora — regiões principais
export const JF_DISTRICTS = [
  // Centro / Hipercentro
  'Centro',
  'Alto dos Passos',
  'Bairro Industrial',
  'Benfica',
  'Botanica',
  'Granbery',
  'Morro da Glória',
  'Santa Helena',
  // Norte
  'Cruzeiro do Sul',
  'Dom Bosco',
  'Furtado de Menezes',
  'Linhares',
  'Milho Branco',
  'Progresso',
  'Santa Cândida',
  'São Benedito',
  'Teixeiras',
  'Vitorino Braga',
  // Sul
  'Cascatinha',
  'Comendador Mafra',
  'Ipiranga',
  'Mariano Procópio',
  'Monte Castelo',
  'Santa Luzia',
  'São Mateus',
  'Salvaterra',
  'Vivendas',
  // Leste
  'Borboleta',
  'Carlos Chagas',
  'Esplanada',
  'Lourdes',
  'Manoel Honório',
  'Nova Era',
  'Santa Efigênia',
  'Taquara Preta',
  // Oeste
  'Bandeirantes',
  'Bom Pastor',
  'Costa Carvalho',
  'Francisco Bernardino',
  'Jardim Natal',
  'Mussurunga',
  'São Pedro',
  'Vila Olavo Costa',
  // Outros / periferia
  'Filgueiras',
  'Igrejinha',
  'Jardim Cachoeira',
  'Nova Califórnia',
  'Outro bairro',
] as const

export type JFDistrict = (typeof JF_DISTRICTS)[number]

// Coordenadas centro de JF
export const JF_CENTER: [number, number] = [-21.7642, -43.3503]
