export const formatINR = (value) => {
  const num = Number(value) || 0
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 0 })}`
}
