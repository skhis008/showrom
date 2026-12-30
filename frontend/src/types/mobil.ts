export type StatusMobil = 'tersedia' | 'sold'
export type Transmisi = 'Manual' | 'Matic' | 'CVT'
export type BahanBakar = 'Bensin' | 'Diesel' | 'Hybrid' | 'Listrik'

export interface Mobil {
  id: number
  nama: string
  brand: string
  harga: number
  tahun: number
  transmisi: Transmisi | string
  bahan_bakar: BahanBakar | string
  status: StatusMobil | string
  foto: string | null
  warna: string | null
  kilometer: number | null
  plat_nomor: string | null
  deskripsi: string | null
  created_at?: string
  updated_at?: string
}

export interface MobilPayload {
  nama: string
  brand: string
  harga: number
  tahun: number
  transmisi: Transmisi | string
  bahan_bakar: BahanBakar | string
  status: StatusMobil | string
  foto: string | null
  warna: string | null
  kilometer: number | null
  plat_nomor: string | null
  deskripsi: string | null
}

export interface MobilFilters {
  search: string
  brand: string
  status: string
  transmisi: string
  bahan_bakar: string
}

export type SortOption = 'terbaru' | 'harga-asc' | 'harga-desc' | 'tahun-desc' | 'km-asc'

export interface MobilStats {
  total: number
  tersedia: number
  sold: number
  nilaiInventaris: number
  brandCount: number
}

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError extends Error {
  errors?: Record<string, string[] | string>
  status?: number
}
