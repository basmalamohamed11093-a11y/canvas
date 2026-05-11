import { useCallback, useEffect, useMemo, useState } from 'react'
import api from '../lib/api.js'
import AuthContext from './AuthContextBase.js'

const STORAGE_TOKEN = 'cb_token'
const STORAGE_USER = 'cb_user'

function readStoredUser() {
  const raw = localStorage.getItem(STORAGE_USER)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_TOKEN))
  const [user, setUser] = useState(() => readStoredUser())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function refreshProfile() {
      if (!token) {
        if (active) setLoading(false)
        return
      }

      try {
        const profile = await api.getMyProfile(token)
        if (active && profile) {
          setUser(profile)
          localStorage.setItem(STORAGE_USER, JSON.stringify(profile))
        }
      } catch {
        if (active) {
          setUser(null)
          setToken(null)
          localStorage.removeItem(STORAGE_TOKEN)
          localStorage.removeItem(STORAGE_USER)
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    refreshProfile()

    return () => {
      active = false
    }
  }, [token])

  const login = useCallback(async (credentials) => {
    const { token: authToken, user: authUser } = await api.login(credentials)
    setToken(authToken)
    setUser(authUser)
    localStorage.setItem(STORAGE_TOKEN, authToken)
    localStorage.setItem(STORAGE_USER, JSON.stringify(authUser))
    return authUser
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.logout(token)
    } catch {
      // Ignore failures and clear local auth state.
    }

    setToken(null)
    setUser(null)
    localStorage.removeItem(STORAGE_TOKEN)
    localStorage.removeItem(STORAGE_USER)
  }, [token])

  const refreshProfile = useCallback(async () => {
    if (!token) return null
    const profile = await api.getMyProfile(token)
    setUser(profile)
    localStorage.setItem(STORAGE_USER, JSON.stringify(profile))
    return profile
  }, [token])

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      logout,
      refreshProfile,
    }),
    [user, token, loading, login, logout, refreshProfile]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

