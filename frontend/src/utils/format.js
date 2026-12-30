const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('id-ID')

export function formatRupiah(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return 'Rp 0'
  return rupiahFormatter.format(num).replace(/\u00A0/g, ' ')
}

export function formatNumber(value) {
  const num = Number(value)
  if (!Number.isFinite(num)) return '0'
  return numberFormatter.format(num)
}

export function formatKm(value) {
  return `${formatNumber(value)} km`
}

export function formatCompactRupiah(value) {
  const num = Number(value)
  if (!Number.isFinite(num) || num <= 0) return 'Rp 0'
  if (num >= 1_000_000_000_000) {
    return `Rp ${numberFormatter.format(Math.round((num / 1_000_000_000_000) * 100) / 100)} T`
  }
  if (num >= 1_000_000_000) {
    return `Rp ${numberFormatter.format(Math.round((num / 1_000_000_000) * 10) / 10)} M`
  }
  if (num >= 1_000_000) {
    return `Rp ${numberFormatter.format(Math.round((num / 1_000_000) * 10) / 10)} jt`
  }
  if (num >= 1_000) {
    return `Rp ${numberFormatter.format(Math.round(num / 1_000))} rb`
  }
  return formatRupiah(num)
}

export function formatTahun(value) {
  return value ? String(value) : '-'
}
