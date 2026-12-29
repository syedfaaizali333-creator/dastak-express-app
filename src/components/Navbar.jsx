import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <nav className="bg-ink text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 p-4">
        <Link to="/" className="mr-auto text-xl font-extrabold text-sun">Dastak Express</Link>
        <Link to="/track">Track</Link>
        {user ? <>
          <Link to="/dashboard">Dashboard</Link>
          {user.role === 'admin' && <Link to="/admin">Admin</Link>}
          <button onClick={logout}>Log out</button>
        </> : <><Link to="/login">Log in</Link><Link to="/register">Register</Link></>}
      </div>
    </nav>
  )
}
