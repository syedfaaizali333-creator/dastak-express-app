import { createContext, useContext, useEffect, useReducer } from 'react'
import { read, write } from '../services/localStorage'
const ShipmentContext = createContext()

const change = (state, id, status, note) => ({
  ...state,
  shipments: state.shipments.map(s => s.id !== id ? s
    : { ...s, status, history: [...s.history, { status, note, at: new Date().toISOString() }] }),
})

function reducer(state, { type, payload }) {
  switch (type) {
    case 'SET_SHIPMENTS': return { ...state, shipments: payload, isLoading: false }
    case 'ADD_SHIPMENT': return { ...state, shipments: [payload, ...state.shipments] }
    case 'UPDATE_STATUS': return change(state, payload.id, payload.status, payload.note)
    case 'CANCEL_SHIPMENT': return change(state, payload, 'Cancelled', 'Cancelled by customer')
    case 'DELETE_SHIPMENT': return { ...state, shipments: state.shipments.filter(s => s.id !== payload) }
    case 'SET_FILTER': return { ...state, ...payload }
    default: return state
  }
}

export function ShipmentProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () =>
    ({ shipments: read('shipments', []), filterStatus: 'All', searchQuery: '', isLoading: false }))
  useEffect(() => write('shipments', state.shipments), [state.shipments])
  useEffect(() => {
    const sync = () => dispatch({ type: 'SET_SHIPMENTS', payload: read('shipments', []) })
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  return <ShipmentContext.Provider value={{ ...state, dispatch }}>{children}</ShipmentContext.Provider>
}
export const useShipments = () => useContext(ShipmentContext)
