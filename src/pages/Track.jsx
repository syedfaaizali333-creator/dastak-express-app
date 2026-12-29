import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useShipments } from '../context/ShipmentContext'
import TrackingStepper from '../components/TrackingStepper'
export default function Track() {
  const { trackingId } = useParams()
  const { shipments } = useShipments()
  const [id, setId] = useState(trackingId || '')
  const go = useNavigate()
  const s = shipments.find(x => x.id === trackingId?.toUpperCase())
  return (<div className="space-y-4">
    <form className="flex max-w-md gap-2" onSubmit={e => { e.preventDefault(); go(`/track/${id.trim().toUpperCase()}`) }}>
      <input className="input" aria-label="Tracking ID" placeholder="TRK-482910" value={id} onChange={e => setId(e.target.value)} required />
      <button className="btn">Track</button>
    </form>
    {trackingId && !s && <p>No parcel found for {trackingId}. Check the ID and try again.</p>}
    {s && <div className="card space-y-4">
      <h1 className="text-2xl font-extrabold">{s.id}</h1>
      <p>{s.from} to {s.to}, {s.type}</p>
      <TrackingStepper status={s.status} />
      <ul>{[...s.history].reverse().map((h, i) => <li key={i} className="border-t border-ink/10 py-2"><b>{h.status}</b> {h.note} <small className="block">{new Date(h.at).toLocaleString()}</small></li>)}</ul>
    </div>}
  </div>)
}
