import { defineStore } from 'pinia'
import http from '../api/http'

const defaultFilters = () => ({
  search: '',
  brand: '',
  status: '',
  transmisi: '',
  bahan_bakar: '',
})

export const useMobilStore = defineStore('mobil', {
  state: () => ({
    items: [],
    loading: false,
    error: null,
    loaded: false,

    filters: defaultFilters(),
    sort: 'terbaru',
    page: 1,
    perPage: 12,

    adminSearch: '',
    adminStatus: '',
    adminPage: 1,
    adminPerPage: 8,
  }),

  getters: {
    brands: (state) =>
      [...new Set(state.items.map((m) => m.brand).filter(Boolean))].sort((a, b) =>
        a.localeCompare(b),
      ),

    filtered: (state) => {
      const f = state.filters
      const q = f.search.trim().toLowerCase()
      return state.items.filter((m) => {
        if (q) {
          const hay = `${m.nama ?? ''} ${m.brand ?? ''} ${m.plat_nomor ?? ''} ${m.warna ?? ''}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        if (f.brand && m.brand !== f.brand) return false
        if (f.status && m.status !== f.status) return false
        if (f.transmisi && m.transmisi !== f.transmisi) return false
        if (f.bahan_bakar && m.bahan_bakar !== f.bahan_bakar) return false
        return true
      })
    },

    sorted() {
      const list = [...this.filtered]
      switch (this.sort) {
        case 'harga-asc':
          list.sort((a, b) => a.harga - b.harga)
          break
        case 'harga-desc':
          list.sort((a, b) => b.harga - a.harga)
          break
        case 'tahun-desc':
          list.sort((a, b) => b.tahun - a.tahun || b.id - a.id)
          break
        case 'km-asc':
          list.sort((a, b) => (a.kilometer ?? 0) - (b.kilometer ?? 0))
          break
        default:
          list.sort((a, b) => b.id - a.id)
      }
      return list
    },

    totalPages() {
      return Math.max(1, Math.ceil(this.sorted.length / this.perPage))
    },

    paged() {
      const p = Math.min(this.page, this.totalPages)
      const start = (p - 1) * this.perPage
      return this.sorted.slice(start, start + this.perPage)
    },

    adminFiltered: (state) => {
      const q = state.adminSearch.trim().toLowerCase()
      return state.items.filter((m) => {
        if (state.adminStatus && m.status !== state.adminStatus) return false
        if (!q) return true
        return `${m.nama ?? ''} ${m.brand ?? ''} ${m.plat_nomor ?? ''}`.toLowerCase().includes(q)
      })
    },

    adminSorted() {
      return [...this.adminFiltered].sort((a, b) => b.id - a.id)
    },

    adminTotalPages() {
      return Math.max(1, Math.ceil(this.adminSorted.length / this.adminPerPage))
    },

    adminPaged() {
      const p = Math.min(this.adminPage, this.adminTotalPages)
      const start = (p - 1) * this.adminPerPage
      return this.adminSorted.slice(start, start + this.adminPerPage)
    },

    stats: (state) => {
      const total = state.items.length
      const tersedia = state.items.filter((m) => m.status === 'tersedia').length
      const sold = total - tersedia
      const nilaiInventaris = state.items.reduce((sum, m) => sum + (Number(m.harga) || 0), 0)
      const brandCount = new Set(state.items.map((m) => m.brand).filter(Boolean)).size
      return { total, tersedia, sold, nilaiInventaris, brandCount }
    },

    activeFilterCount: (state) =>
      Object.values(state.filters).filter((v) => String(v).trim() !== '').length,
  },

  actions: {
    async fetchMobils(force = false) {
      if (this.loading) return
      if (this.loaded && !force) return
      this.loading = true
      this.error = null
      try {
        const { data } = await http.get('/mobil')
        this.items = Array.isArray(data?.data) ? data.data : []
        this.loaded = true
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async createMobil(payload) {
      const { data } = await http.post('/mobil', payload)
      const created = data?.data
      if (created) this.items = [created, ...this.items]
      return created
    },

    async updateMobil(id, payload) {
      const { data } = await http.put(`/mobil/${id}`, payload)
      const updated = data?.data
      if (updated) this.items = this.items.map((m) => (m.id === id ? updated : m))
      return updated
    },

    async deleteMobil(id) {
      await http.delete(`/mobil/${id}`)
      this.items = this.items.filter((m) => m.id !== id)
      if (this.adminPage > this.adminTotalPages) {
        this.adminPage = this.adminTotalPages
      }
      if (this.page > this.totalPages) {
        this.page = this.totalPages
      }
    },

    setFilter(key, value) {
      this.filters[key] = value
      this.page = 1
    },

    resetFilters() {
      this.filters = defaultFilters()
      this.page = 1
    },

    setSort(value) {
      this.sort = value
      this.page = 1
    },

    setPage(page) {
      this.page = Math.min(Math.max(1, page), this.totalPages)
    },

    setAdminSearch(value) {
      this.adminSearch = value
      this.adminPage = 1
    },

    setAdminStatus(value) {
      this.adminStatus = value
      this.adminPage = 1
    },

    setAdminPage(page) {
      this.adminPage = Math.min(Math.max(1, page), this.adminTotalPages)
    },
  },
})
