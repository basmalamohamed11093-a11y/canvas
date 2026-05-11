export default function StatusBadge({ status }) {
  const normalized = (status || 'Pending').toString().toLowerCase()
  const className = `badge ${normalized}`
  return <span className={className}>{status || 'Pending'}</span>
}
