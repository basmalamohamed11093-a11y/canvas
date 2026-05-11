import { useState } from 'react'
import api from '../lib/api.js'
import { useAuth } from '../hooks/useAuth.js'
import { formatDateTime } from '../lib/format.js'

export default function Profile() {
  const { user, token, logout, refreshProfile } = useAuth()
  const [notice, setNotice] = useState('')
  const [refreshing, setRefreshing] = useState(false)

  if (!user) {
    return null
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    setNotice('')

    try {
      await refreshProfile()
      setNotice('Profile refreshed.')
    } catch (error) {
      setNotice(error.message)
    } finally {
      setRefreshing(false)
    }
  }

  const handleDeactivate = async () => {
    if (!window.confirm('Deactivate your account?')) return

    try {
      await api.deactivateUser(user.id, token)
      await logout()
    } catch (error) {
      setNotice(error.message)
    }
  }

  return (
    <div className="panel" style={{ maxWidth: '640px', margin: '0 auto' }}>
      <div className="section-title">Profile</div>
      {notice && <div className="notice">{notice}</div>}
      <div className="list">
        <div className="list-item">
          <div>
            <div className="card-title">{user.username}</div>
            <div className="meta">{user.email}</div>
          </div>
          <span className="tag">{user.role}</span>
        </div>
        <div className="list-item">
          <div>
            <div className="card-title">Account status</div>
            <div className="meta">Active: {user.isActive ? 'Yes' : 'No'}</div>
          </div>
          <div className="meta">Created {formatDateTime(user.createdAt)}</div>
        </div>
      </div>
      <div className="nav-actions" style={{ marginTop: '20px' }}>
        <button className="button ghost" type="button" onClick={handleRefresh} disabled={refreshing}>
          {refreshing ? 'Refreshing...' : 'Refresh profile'}
        </button>
        <button className="button" type="button" onClick={handleDeactivate}>
          Deactivate account
        </button>
      </div>
    </div>
  )
}
