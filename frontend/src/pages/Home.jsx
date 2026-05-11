import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../lib/api.js'
import ArtworkCard from '../components/ArtworkCard.jsx'

export default function Home() {
  const navigate = useNavigate()
  const [featured, setFeatured] = useState([])
  const [filters, setFilters] = useState({ artistName: '', category: '', tags: '' })

  useEffect(() => {
    let active = true
    api
      .getArtworks()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setFeatured(data.slice(0, 6))
        }
      })
      .catch(() => {
        if (active) setFeatured([])
      })

    return () => {
      active = false
    }
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    navigate(`/artworks?${params.toString()}`)
  }

  return (
    <div className="stack">
      <section className="hero">
        <div>
          <h1>Bid on modern art with live, cinematic energy.</h1>
          <p>
            CanvasBid is the live auction space for collectors, artists, and buyers who want speed,
            clarity, and a little theater.
          </p>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                className="input"
                placeholder="Artist name"
                value={filters.artistName}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, artistName: event.target.value }))
                }
              />
              <input
                className="input"
                placeholder="Category"
                value={filters.category}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, category: event.target.value }))
                }
              />
              <input
                className="input"
                placeholder="Tags"
                value={filters.tags}
                onChange={(event) => setFilters((prev) => ({ ...prev, tags: event.target.value }))}
              />
            </div>
            <button className="button primary" type="submit">
              Search auctions
            </button>
          </form>
        </div>
        <div className="hero-card">
          <div className="tag">Live bidding</div>
          <h3 style={{ margin: '12px 0' }}>Real-time rooms</h3>
          <p className="helper">
            Join an auction, chat with the room, and watch bids update instantly via SignalR.
          </p>
        </div>
      </section>

      <section className="stack">
        <div className="section-title">Featured lots</div>
        {featured.length === 0 ? (
          <div className="notice warning">No artworks yet. Be the first to list.</div>
        ) : (
          <div className="grid">
            {featured.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        )}
      </section>

      <section className="grid">
        {[
          {
            title: 'Curated discovery',
            text: 'Search by artist, category, or tag and keep a watchlist for big moments.',
          },
          {
            title: 'Artist first',
            text: 'Create, update, and extend auctions on your schedule from the studio dashboard.',
          },
          {
            title: 'Admin oversight',
            text: 'Approve artists and artworks with confidence and review system stats.',
          },
        ].map((item) => (
          <div className="card" key={item.title}>
            <div className="card-title">{item.title}</div>
            <p className="helper">{item.text}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
