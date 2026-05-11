import { createContext } from 'react'

const AuthContext = createContext({
  user: null,
  token: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
  refreshProfile: async () => {},
})

export default AuthContext
