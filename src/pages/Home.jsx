import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
export default function Home() {
  const [id, setId] = useState('')
  const go = useNavigate()
  const services = [['Same-city express', 'Priority pickup for urgent parcels.'], ['Cash on delivery', 'Built for online sellers, with the amount tracked.'], ['PIN-verified handover', 'Delivery closes only with the receiver’s PIN.']]
  return (<>
    <section className="py-12">
      <h1 className="max-w-xl text-4xl font-extrabold sm:text-6xl">A knock you can trust.</h1>
      <p className="my-4 max-w-lg">Book a parcel, see the price before you confirm, and follow it to the door.</p>
      <form className="flex max-w-md gap-2" onSubmit={e => { e.preventDefault(); if (id.trim()) go(`/track/${id.trim().toUpperCase()}`) }}>
        <input className="input" aria-label="Tracking ID" placeholder="TRK-482910" value={id} onChange={e => setId(e.target.value)} />
        <button className="btn">Track</button>
      </form>
      <Link to="/dashboard/new" className="mt-4 inline-block font-semibold underline">Book a shipment</Link>
    </section>
    <div className="grid gap-4 sm:grid-cols-3">
      {services.map(([t, d]) => <div key={t} className="card"><h2 className="font-semibold">{t}</h2><p>{d}</p></div>)}
    </div>
  </>)
}
