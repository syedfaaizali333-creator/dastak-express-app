import { Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import PublicRoute from './components/routes/PublicRoute'
import PrivateRoute from './components/routes/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Track from './pages/Track'
import Dashboard from './pages/Dashboard'
import CreateShipment from './pages/CreateShipment'
import Admin from './pages/Admin'

export default function App() {
  return (<>
    <Navbar />
    <main className="mx-auto max-w-5xl p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/track/:trackingId?" element={<Track />} />
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/new" element={<CreateShipment />} />
        </Route>
        <Route element={<PrivateRoute adminOnly />}>
          <Route path="/admin" element={<Admin />} />
        </Route>
        <Route path="*" element={<div className="py-20 text-center"><h1 className="text-4xl font-extrabold">404: Page not found</h1><Link className="underline" to="/">Back to Home</Link></div>} />
      </Routes>
    </main>
  </>)
}
