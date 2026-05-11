import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '24px' }}>
      <div className="panel" style={{ maxWidth: '580px', textAlign: 'center' }}>
        <div style={{ fontSize: '72px', fontWeight: '700', marginBottom: '16px', color: 'var(--gold)' }}>
          404
        </div>
        <div className="section-title">Canvas not found</div>
        <p className="helper">
          The masterpiece you are looking for has left the gallery. It may have been sold, removed, or never existed.
        </p>
        <div className="stack" style={{ marginTop: '28px', gap: '12px' }}>
          <Link to="/" className="button primary" style={{ display: 'inline-block', textAlign: 'center' }}>
            ← Return to home
          </Link>
          <Link to="/artworks" className="button secondary" style={{ display: 'inline-block', textAlign: 'center' }}>
            Browse auctions
          </Link>
        </div>
      </div>
    </div>
  )
}
