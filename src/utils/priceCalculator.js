export function calculatePrice(weight, type) {
  const [base, perKg] = type === 'Express' ? [400, 130] : [200, 80]
  return base + Math.ceil(Math.max(0, Number(weight) - 1)) * perKg
}
