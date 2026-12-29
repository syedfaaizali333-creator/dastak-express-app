export function generateTrackingId(existing = []) {
  let id
  do id = 'TRK-' + Math.floor(100000 + Math.random() * 900000)
  while (existing.some(s => s.id === id))
  return id
}
