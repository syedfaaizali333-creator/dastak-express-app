import { createContext, useContext, useReducer } from 'react'
import { read, write } from '../services/localStorage'
const AuthContext = createContext()

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START': return { ...state, isLoading: true, error: null }
    case 'LOGIN_SUCCESS': return { user: action.payload, isAuthenticated: true, isLoading: false, error: null }
    case 'LOGIN_FAILURE': return { ...state, isLoading: false, error: action.payload }
    case 'LOGOUT': return { user: null, isAuthenticated: false, isLoading: false, error: null }
    default: return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => {
    const user = read('session', null)
    return { user, isAuthenticated: !!user, isLoading: false, error: null }
  })
  const start = ({ password, ...user }) => { write('session', user); dispatch({ type: 'LOGIN_SUCCESS', payload: user }) }
  const fail = payload => dispatch({ type: 'LOGIN_FAILURE', payload })

  const login = ({ email, password }) => {
    dispatch({ type: 'LOGIN_START' })
    const user = read('users', []).find(u => u.email === email.trim().toLowerCase() && u.password === password)
    user ? start(user) : fail('Wrong email or password.')
  }
  const register = ({ name, email, password }) => {
    dispatch({ type: 'LOGIN_START' })
    const users = read('users', [])
    const clean = email.trim().toLowerCase()
    if (users.some(u => u.email === clean)) return fail('That email is already registered. Log in instead.')
    const user = { id: crypto.randomUUID(), name, email: clean, password, role: 'customer' }
    write('users', [...users, user])
    start(user)
  }
  const logout = () => { localStorage.removeItem('session'); dispatch({ type: 'LOGOUT' }) }

  return <AuthContext.Provider value={{ ...state, login, register, logout }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
