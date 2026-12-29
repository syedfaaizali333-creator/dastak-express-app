export const STEPS = ['Pending', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered']
export default function TrackingStepper({ status }) {
  if (status === 'Cancelled') return <p className="font-semibold text-red-700">This shipment was cancelled.</p>
  const now = STEPS.indexOf(status)
  return (
    <ol className="flex flex-col gap-2 sm:flex-row">
      {STEPS.map((step, i) => (
        <li key={step} aria-current={i === now ? 'step' : undefined}
          className={`flex-1 border-l-8 pl-2 sm:border-l-0 sm:border-t-8 sm:pl-0 sm:pt-2 ${i <= now ? 'border-sun font-semibold' : 'border-ink/10 text-ink/50'}`}>{step}</li>
      ))}
    </ol>
  )
}
