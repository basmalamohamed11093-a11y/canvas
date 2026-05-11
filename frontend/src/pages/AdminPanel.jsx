import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import { useAuth } from '../hooks/useAuth.js'
import { formatDateTime } from '../lib/format.js'

export default function AdminPanel() {
  const { token } = useAuth()
  const [pendingArtists, setPendingArtists] = useState([])
  const [pendingArtworks, setPendingArtworks] = useState([])
  const [stats, setStats] = useState(null)
  const [artists, setArtists] = useState([])
  const [buyers, setBuyers] = useState([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const [artistsPending, artworksPending, statsData, artistsData, buyersData] =
          await Promise.all([
            api.listPendingArtists(token),
            api.listPendingArtworks(token),
            api.getAdminStats(token),
            api.getAllArtists(token),
            api.getAllBuyers(token),
          ])

        if (active) {
          setPendingArtists(Array.isArray(artistsPending) ? artistsPending : [])
          setPendingArtworks(Array.isArray(artworksPending) ? artworksPending : [])
          setStats(statsData && typeof statsData === 'object' ? statsData : null)
          setArtists(Array.isArray(artistsData) ? artistsData : [])
          setBuyers(Array.isArray(buyersData) ? buyersData : [])
        }
      } catch (error) {
        if (active) setNotice(error.message)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [token])

  const handleArtistAction = async (id, action) => {
    try {
      if (action === 'approve') await api.approveArtist(id, token)
      if (action === 'reject') await api.rejectArtist(id, token)
      setPendingArtists((prev) => prev.filter((item) => item.id !== id))
    } catch (error) {
      setNotice(error.message)
    }
  }

  const handleArtworkAction = async (id, action) => {
    try {
      if (action === 'approve') await api.approveArtwork(id, token)
      if (action === 'reject') await api.rejectArtwork(id, token)
      setPendingArtworks((prev) => prev.filter((item) => item.id !== id))
    } catch (error) {
      setNotice(error.message)
    }
  }

  return (
    <div className="stack">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <div className="section-title" style={{ margin: '0 0 4px' }}>Admin Control Center</div>
          <p className="helper" style={{ margin: 0 }}>System management and approvals</p>
        </div>
        <div className="badge approved" style={{ fontSize: '12px' }}>👑 Admin</div>
      </div>
      {notice && <div className="notice error">{notice}</div>}

      <div className="grid">
        <div className="panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>👥</div>
          <div className="card-title" style={{ marginBottom: '4px' }}>Total Users</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--teal)' }}>
            {stats?.totalUsers || 0}
          </div>
        </div>
        <div className="panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎨</div>
          <div className="card-title" style={{ marginBottom: '4px' }}>Artists</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--purple)' }}>
            {stats?.totalArtists || 0}
          </div>
        </div>
        <div className="panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>💰</div>
          <div className="card-title" style={{ marginBottom: '4px' }}>Buyers</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--gold-dark)' }}>
            {stats?.totalBuyers || 0}
          </div>
        </div>
        <div className="panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>🖼️</div>
          <div className="card-title" style={{ marginBottom: '4px' }}>Artworks</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--sage)' }}>
            {stats?.totalArtworks || 0}
          </div>
        </div>
        <div className="panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>💎</div>
          <div className="card-title" style={{ marginBottom: '4px' }}>Total Bids</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--clay)' }}>
            {stats?.totalBids || 0}
          </div>
        </div>
        <div className="panel" style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(217, 122, 90, 0.1) 0%, rgba(217, 122, 90, 0.05) 100%)' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>⏳</div>
          <div className="card-title" style={{ marginBottom: '4px' }}>Pending</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--clay-dark)' }}>
            {pendingArtists.length + pendingArtworks.length}
          </div>
        </div>
      </div>

      <div className="split">
        <div className="panel">
          <div className="section-title" style={{ margin: '0 0 16px', fontSize: '22px' }}>👤 Artist Approvals</div>
          {pendingArtists.length === 0 ? (
            <div className="flex-center" style={{ minHeight: '200px', color: 'var(--ink-lighter)' }}>
              ✓ All artists approved
            </div>
          ) : (
            <div className="list">
              {pendingArtists.map((artist) => (
                <div key={artist.id} className="list-item">
                  <div>
                    <div className="card-title" style={{ marginBottom: '4px' }}>{artist.username}</div>
                    <div className="meta">{artist.email}</div>
                  </div>
                  <div className="nav-actions" style={{ gap: '6px' }}>
                    <button 
                      className="button secondary" 
                      onClick={() => handleArtistAction(artist.id, 'approve')}
                      style={{ padding: '8px 12px', fontSize: '12px' }}
                    >
                      ✓ Approve
                    </button>
                    <button 
                      className="button danger" 
                      onClick={() => handleArtistAction(artist.id, 'reject')}
                      style={{ padding: '8px 12px', fontSize: '12px' }}
                    >
                      ✕ Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="section-title" style={{ margin: '0 0 16px', fontSize: '22px' }}>📋 Pending Count</div>
          <div className="stack" style={{ gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(44, 122, 123, 0.1) 0%, rgba(44, 122, 123, 0.05) 100%)',
              padding: '16px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(44, 122, 123, 0.2)'
            }}>
              <div className="helper">Artists awaiting approval</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--teal)' }}>
                {pendingArtists.length}
              </div>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, rgba(244, 183, 64, 0.1) 0%, rgba(244, 183, 64, 0.05) 100%)',
              padding: '16px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(244, 183, 64, 0.2)'
            }}>
              <div className="helper">Artworks awaiting approval</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--gold-dark)' }}>
                {pendingArtworks.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-title" style={{ margin: '0 0 16px', fontSize: '22px' }}>🎨 Artwork Approvals</div>
        {pendingArtworks.length === 0 ? (
          <div className="flex-center" style={{ minHeight: '200px', color: 'var(--ink-lighter)' }}>
            ✓ All artworks approved
          </div>
        ) : (
          <div className="list">
            {pendingArtworks.map((artwork) => (
              <div key={artwork.id} className="list-item" style={{ gap: '16px' }}>
                <img src={artwork.imageUrl} alt={artwork.title} style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div className="card-title" style={{ marginBottom: '4px' }}>{artwork.title}</div>
                  <div className="meta">by {artwork.artistName}</div>
                  <div className="meta" style={{ fontSize: '12px', marginTop: '4px' }}>
                    Ends {formatDateTime(artwork.auctionEndTime)}
                  </div>
                </div>
                <div className="nav-actions" style={{ gap: '6px' }}>
                  <button 
                    className="button secondary" 
                    onClick={() => handleArtworkAction(artwork.id, 'approve')}
                    style={{ padding: '8px 12px', fontSize: '12px', whiteSpace: 'nowrap' }}
                  >
                    ✓ Approve
                  </button>
                  <button 
                    className="button danger" 
                    onClick={() => handleArtworkAction(artwork.id, 'reject')}
                    style={{ padding: '8px 12px', fontSize: '12px', whiteSpace: 'nowrap' }}
                  >
                    ✕ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="panel">
        <div className="section-title" style={{ margin: '0 0 16px' }}>🎨 All registered artists</div>
        {artists.length === 0 ? (
          <div className="flex-center" style={{ minHeight: '200px', color: 'var(--ink-lighter)' }}>
            No artists registered yet
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {artists.map((artist) => (
                  <tr key={artist.id}>
                    <td style={{ fontWeight: '600' }}>{artist.username}</td>
                    <td className="helper">{artist.email}</td>
                    <td>
                      <span className={`badge ${artist.isActive ? 'approved' : 'pending'}`}>
                        {artist.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="helper">{formatDateTime(artist.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="panel">
        <div className="section-title" style={{ margin: '0 0 16px' }}>💰 All registered buyers</div>
        {buyers.length === 0 ? (
          <div className="flex-center" style={{ minHeight: '200px', color: 'var(--ink-lighter)' }}>
            No buyers registered yet
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {buyers.map((buyer) => (
                  <tr key={buyer.id}>
                    <td style={{ fontWeight: '600' }}>{buyer.username}</td>
                    <td className="helper">{buyer.email}</td>
                    <td>
                      <span className={`badge ${buyer.isActive ? 'approved' : 'pending'}`}>
                        {buyer.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="helper">{formatDateTime(buyer.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
