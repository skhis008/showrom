import { defineStore } from 'pinia'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastItem {
  id: number
  type: ToastType
  title: string
  message: string
}

interface PushOptions {
  type?: ToastType
  title?: string
  message?: string
  duration?: number
}

let nextId = 1

export const useToastStore = defineStore('toast', {
  state: (): { items: ToastItem[] } => ({
    items: [],
  }),
  actions: {
    push({ type = 'success', title = '', message = '', duration = 3800 }: PushOptions): number {
      const id = nextId++
      this.items.push({ id, type, title, message })
      if (duration > 0) {
        setTimeout(() => this.remove(id), duration)
      }
      return id
    },
    success(message: string, title = 'Berhasil'): number {
      return this.push({ type: 'success', title, message })
    },
    error(message: string, title = 'Gagal'): number {
      return this.push({ type: 'error', title, message, duration: 5000 })
    },
    info(message: string, title = 'Info'): number {
      return this.push({ type: 'info', title, message })
    },
    remove(id: number): void {
      this.items = this.items.filter((item) => item.id !== id)
    },
  },
})
