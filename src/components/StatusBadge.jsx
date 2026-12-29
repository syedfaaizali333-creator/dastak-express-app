export default function StatusBadge({ status }) {
  const color = status === 'Delivered' ? 'bg-green-100 text-green-900' : status === 'Cancelled' ? 'bg-red-100 text-red-900' : 'bg-sun/25'
  return <span className={`rounded-full px-3 py-1 text-sm font-semibold ${color}`}>{status}</span>
}
