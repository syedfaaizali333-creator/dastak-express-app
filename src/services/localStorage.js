export const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
export const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

// Demo data on first visit. Passwords are plain text: demo only.
if (!read('users')) write('users', [
  { id: 'u1', name: 'Admin', email: 'admin@dastak.test', password: 'Admin@123', role: 'admin' },
  { id: 'u2', name: 'Ali', email: 'ali@dastak.test', password: 'Customer@123', role: 'customer' },
])
if (!read('shipments')) write('shipments', [{
  id: 'TRK-482910', userId: 'u2', sender: 'Ali', senderPhone: '03001234567', receiver: 'Sara', receiverPhone: '03111234567',
  from: 'Saddar', to: 'Gulshan', weight: 2, category: 'Documents', type: 'Express', cod: 1500, price: 530, pin: '4821',
  status: 'In Transit', history: [{ status: 'In Transit', note: 'Rider is on the way', at: new Date().toISOString() }],
}])
