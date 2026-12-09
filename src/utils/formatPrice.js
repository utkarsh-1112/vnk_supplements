export const formatPrice = (n) =>
  `Dhs. ${Number(n).toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
