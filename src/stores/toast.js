import { defineStore } from 'pinia'

let nextId = 1

export const useToastStore = defineStore('toast', {
  state: () => ({
    items: [],
  }),
  actions: {
    push({ type = 'success', title = '', message = '', duration = 3800 }) {
      const id = nextId++
      this.items.push({ id, type, title, message })
      if (duration > 0) {
        setTimeout(() => this.remove(id), duration)
      }
      return id
    },
    success(message, title = 'Berhasil') {
      return this.push({ type: 'success', title, message })
    },
    error(message, title = 'Gagal') {
      return this.push({ type: 'error', title, message, duration: 5000 })
    },
    info(message, title = 'Info') {
      return this.push({ type: 'info', title, message })
    },
    remove(id) {
      this.items = this.items.filter((item) => item.id !== id)
    },
  },
})
