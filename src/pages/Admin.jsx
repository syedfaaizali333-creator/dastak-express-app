import { useState } from 'react'
import { useShipments } from '../context/ShipmentContext'
import StatusBadge from '../components/StatusBadge'
import { STEPS } from '../components/TrackingStepper'
import { read } from '../services/localStorage'

function Row({ s, owner }) {
  const { dispatch } = useShipments()
  const [status, setStatus] = useState(s.status)
  const [note, setNote] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState(false)
  const save = () => {
    if (status === 'Delivered' && s.status !== 'Delivered' && pin !== s.pin) return setError('PIN does not match. Ask the receiver again.')
    dispatch({ type: 'UPDATE_STATUS', payload: { id: s.id, status, note } })
    setNote(''); setError('')
  }
  return (<div className="card space-y-2">
    <div className="flex flex-wrap items-center gap-2"><b>{s.id}</b><span className="mr-auto">{owner}: {s.from} to {s.to}, Rs {s.price}, COD Rs {s.cod}</span><StatusBadge status={s.status} /></div>
    <div className="flex flex-col gap-2 sm:flex-row">
      {s.status !== 'Cancelled' && <>
        <select className="input" aria-label="New status" value={status} onChange={e => setStatus(e.target.value)}>{STEPS.map(x => <option key={x}>{x}</option>)}</select>
        <input className="input" placeholder="Short note" value={note} maxLength={80} onChange={e => setNote(e.target.value)} />
        {status === 'Delivered' && s.status !== 'Delivered' && <input className="input" placeholder="Receiver PIN" value={pin} onChange={e => setPin(e.target.value)} />}
        <button className="btn" onClick={save}>Update</button>
      </>}
      <button className="text-red-700 underline" onClick={() => confirm ? dispatch({ type: 'DELETE_SHIPMENT', payload: s.id }) : setConfirm(true)}>{confirm ? 'Confirm delete' : 'Delete'}</button>
    </div>
    {error && <p role="alert" className="text-red-700">{error}</p>}
  </div>)
}

export default function Admin() {
  const { shipments } = useShipments()
  const users = read('users', [])
  const count = x => shipments.filter(s => s.status === x).length
  const live = shipments.filter(s => s.status !== 'Cancelled')
  const cards = [['Total', shipments.length], ['Pending', count('Pending')], ['In Transit', count('In Transit')], ['Delivered', count('Delivered')], ['Revenue', 'Rs ' + live.reduce((n, s) => n + s.price, 0)], ['COD due', 'Rs ' + live.filter(s => s.status !== 'Delivered').reduce((n, s) => n + s.cod, 0)]]
  return (<div className="space-y-4">
    <h1 className="text-2xl font-extrabold">Dispatch panel</h1>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{cards.map(([k, v]) => <div key={k} className="card">{k}<p className="text-2xl font-extrabold">{v}</p></div>)}</div>
    {shipments.map(s => <Row key={s.id} s={s} owner={users.find(u => u.id === s.userId)?.name ?? 'Unknown'} />)}
  </div>)
}
