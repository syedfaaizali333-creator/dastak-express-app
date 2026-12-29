import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useShipments } from '../context/ShipmentContext'
import StatusBadge from '../components/StatusBadge'
import { STEPS } from '../components/TrackingStepper'
export default function Dashboard() {
  const { user } = useAuth()
  const { shipments, filterStatus, searchQuery, dispatch } = useShipments()
  const mine = shipments.filter(s => s.userId === user.id)
  const list = mine.filter(s => (filterStatus === 'All' || s.status === filterStatus) && `${s.id} ${s.receiver}`.toLowerCase().includes(searchQuery.toLowerCase()))
  const cod = mine.filter(s => !['Delivered', 'Cancelled'].includes(s.status)).reduce((n, s) => n + s.cod, 0)
  const set = payload => dispatch({ type: 'SET_FILTER', payload })
  return (<div className="space-y-4">
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="mr-auto text-2xl font-extrabold">Your shipments</h1>
      <Link to="/dashboard/new" className="btn">Book a shipment</Link>
    </div>
    <p>COD still to collect: <b>Rs {cod}</b></p>
    <div className="flex flex-col gap-2 sm:flex-row">
      <input className="input" aria-label="Search" placeholder="Search ID or receiver" value={searchQuery} onChange={e => set({ searchQuery: e.target.value })} />
      <select className="input" aria-label="Status filter" value={filterStatus} onChange={e => set({ filterStatus: e.target.value })}>
        {['All', ...STEPS, 'Cancelled'].map(x => <option key={x}>{x}</option>)}
      </select>
    </div>
    {!list.length && <p>No shipments to show. Book one or change the filter.</p>}
    {list.map(s => <div key={s.id} className="card flex flex-wrap items-center gap-3">
      <div className="mr-auto"><Link className="font-semibold underline" to={`/track/${s.id}`}>{s.id}</Link>
        <p>To {s.receiver}, Rs {s.price}. Delivery PIN: <b>{s.pin}</b> (share with receiver)</p></div>
      <StatusBadge status={s.status} />
      {s.status === 'Pending' && <button className="text-red-700 underline" onClick={() => dispatch({ type: 'CANCEL_SHIPMENT', payload: s.id })}>Cancel</button>}
    </div>)}
  </div>)
}
