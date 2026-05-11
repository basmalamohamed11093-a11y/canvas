import { useContext } from 'react'
import AuthContext from '../context/AuthContextBase.js'

export function useAuth() {
  return useContext(AuthContext)
}
