import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShipments } from '../context/ShipmentContext'
import { calculatePrice } from '../utils/priceCalculator'
import { generateTrackingId } from '../utils/generateTrackingId'
const FIELDS = [['sender', 'Sender name'], ['senderPhone', 'Sender phone', 'tel'], ['from', 'Pickup area'], ['receiver', 'Receiver name'], ['receiverPhone', 'Receiver phone', 'tel'], ['to', 'Drop-off area'], ['weight', 'Weight (kg)', 'number'], ['cod', 'COD amount (Rs, 0 if prepaid)', 'number']]
export default function CreateShipment() {
  const { user } = useAuth()
  const { shipments, dispatch } = useShipments()
  const go = useNavigate()
  const [f, setF] = useState({ category: 'Documents', type: 'Standard', cod: 0, weight: 1 })
  const price = calculatePrice(f.weight, f.type)
  const bind = k => ({ value: f[k] ?? '', onChange: e => setF({ ...f, [k]: e.target.value }) })
  const submit = e => {
    e.preventDefault()
    dispatch({ type: 'ADD_SHIPMENT', payload: {
      ...f, id: generateTrackingId(shipments), userId: user.id, weight: Number(f.weight), cod: Number(f.cod), price,
      pin: String(Math.floor(1000 + Math.random() * 9000)), status: 'Pending',
      history: [{ status: 'Pending', note: 'Booking received', at: new Date().toISOString() }],
    } })
    dispatch({ type: 'SET_FILTER', payload: { filterStatus: 'All', searchQuery: '' } })
    go('/dashboard')
  }
  return (
    <form onSubmit={submit} className="card grid gap-3 sm:grid-cols-2">
      <h1 className="text-2xl font-extrabold sm:col-span-2">Book a shipment</h1>
      {FIELDS.map(([k, label, type = 'text']) => <label key={k}>{label}
        <input className="input" type={type} required min={k === 'weight' ? 0.1 : 0} step="any" {...bind(k)} /></label>)}
      <label>Category<select className="input" {...bind('category')}>{['Documents', 'Electronics', 'Clothing', 'Fragile', 'Other'].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>Delivery type<select className="input" {...bind('type')}><option>Standard</option><option>Express</option></select></label>
      <p className="text-xl font-extrabold">Delivery fee: Rs {price}</p>
      <button className="btn">Confirm booking</button>
    </form>
  )
}
