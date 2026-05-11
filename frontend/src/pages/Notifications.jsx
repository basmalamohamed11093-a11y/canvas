import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import { useAuth } from '../hooks/useAuth.js'
import { formatDateTime } from '../lib/format.js'

export default function Notifications() {
  const { token } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const data = await api.getNotifications(token)
        if (active) setNotifications(Array.isArray(data) ? data : [])
      } catch (error) {
        if (active) setNotice(error.message)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [token])

  const handleMarkRead = async (id) => {
    try {
      await api.markNotificationRead(id, token)
      setNotifications((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isRead: true } : item))
      )
    } catch (error) {
      setNotice(error.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.deleteNotification(id, token)
      setNotifications((prev) => prev.filter((item) => item.id !== id))
    } catch (error) {
      setNotice(error.message)
    }
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length

  return (
    <div className="stack">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="section-title" style={{ margin: 0 }}>Notifications</div>
        {unreadCount > 0 && (
          <div className="tag">
            {unreadCount} unread
          </div>
        )}
      </div>
      {notice && <div className="notice error">{notice}</div>}
      {notifications.length === 0 ? (
        <div className="flex-center" style={{ minHeight: '300px', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '48px' }}>📭</div>
          <div className="notice warning" style={{ textAlign: 'center' }}>No notifications yet. Activity will appear here.</div>
        </div>
      ) : (
        <div className="list">
          {notifications.map((item) => (
            <div className="list-item" key={item.id} style={{
              opacity: item.isRead ? 0.75 : 1,
              borderLeft: `4px solid ${item.isRead ? 'rgba(31, 29, 26, 0.15)' : 'var(--teal)'}`,
              paddingLeft: '16px'
            }}>
              <div style={{ flex: 1 }}>
                <div className="card-title" style={{ marginBottom: '4px' }}>
                  {item.title}
                  {!item.isRead && <span className="tag" style={{ marginLeft: '8px', fontSize: '10px' }}>New</span>}
                </div>
                <div className="meta">{item.message}</div>
                <div className="meta" style={{ fontSize: '12px', marginTop: '4px' }}>
                  {formatDateTime(item.createdAt)}
                </div>
              </div>
              <div className="nav-actions" style={{ gap: '6px', marginLeft: '12px' }}>
                {!item.isRead && (
                  <button className="button ghost" type="button" onClick={() => handleMarkRead(item.id)} style={{ padding: '8px 14px', fontSize: '12px' }}>
                    Read
                  </button>
                )}
                <button className="button ghost" type="button" onClick={() => handleDelete(item.id)} style={{ padding: '8px 14px', fontSize: '12px' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
