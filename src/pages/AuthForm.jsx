import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
export default function AuthForm({ isNew }) {
  const { login, register, error, isLoading } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const fields = isNew ? ['name', 'email', 'password'] : ['email', 'password']
  return (
    <form className="card mx-auto mt-8 max-w-sm space-y-3" onSubmit={e => { e.preventDefault(); (isNew ? register : login)(form) }}>
      <h1 className="text-2xl font-extrabold">{isNew ? 'Create account' : 'Log in'}</h1>
      {fields.map(f => <input key={f} className="input capitalize" placeholder={f} aria-label={f} required
        type={f === 'name' ? 'text' : f} minLength={f === 'password' ? 6 : undefined}
        value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />)}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className="btn w-full" disabled={isLoading}>{isNew ? 'Register' : 'Log in'}</button>
    </form>
  )
}
