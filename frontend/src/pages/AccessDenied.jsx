import { Link } from 'react-router-dom'

export default function AccessDenied() {
  return (
    <div className="flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '24px' }}>
      <div className="panel" style={{ maxWidth: '580px', textAlign: 'center' }}>
        <div style={{ fontSize: '64px', fontWeight: '700', marginBottom: '16px', color: 'var(--clay)' }}>
          🔒
        </div>
        <div className="section-title">Access denied</div>
        <p className="helper">
          This gallery is reserved for a specific audience. Your current role does not grant you access to this area.
        </p>
        <div className="stack" style={{ marginTop: '28px', gap: '12px' }}>
          <Link to="/" className="button primary" style={{ display: 'inline-block', textAlign: 'center' }}>
            ← Go back home
          </Link>
          <Link to="/artworks" className="button ghost" style={{ display: 'inline-block', textAlign: 'center' }}>
            Browse public auctions
          </Link>
        </div>
      </div>
    </div>
  )
}
