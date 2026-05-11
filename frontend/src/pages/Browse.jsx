import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../lib/api.js'
import ArtworkCard from '../components/ArtworkCard.jsx'

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [artworks, setArtworks] = useState([])
  const [notice, setNotice] = useState('')
  const [filters, setFilters] = useState({
    artistName: searchParams.get('artistName') || '',
    category: searchParams.get('category') || '',
    tags: searchParams.get('tags') || '',
  })

  const hasFilters = useMemo(
    () => Object.values(filters).some((value) => value && value.trim() !== ''),
    [filters]
  )

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const data = hasFilters ? await api.searchArtworks(filters) : await api.getArtworks()
        if (active) {
          setArtworks(Array.isArray(data) ? data : [])
          setNotice('')
        }
      } catch (error) {
        if (active) {
          setNotice(error.message)
          setArtworks([])
        }
      }
    }

    load()

    return () => {
      active = false
    }
  }, [filters, hasFilters])

  const handleSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    setSearchParams(params)
  }

  return (
    <div className="stack">
      <div className="section-title">Explore auctions</div>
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
            onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
          />
          <input
            className="input"
            placeholder="Tags"
            value={filters.tags}
            onChange={(event) => setFilters((prev) => ({ ...prev, tags: event.target.value }))}
          />
        </div>
        <button className="button primary" type="submit">
          Apply filters
        </button>
      </form>

      {notice && <div className="notice error">{notice}</div>}

      {artworks.length === 0 ? (
        <div className="notice warning">No artworks found for these filters.</div>
      ) : (
        <div className="grid">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      )}
    </div>
  )
}
