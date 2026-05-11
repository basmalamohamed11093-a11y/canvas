import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [notice, setNotice] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setNotice('')

    try {
      await login(form)
      navigate('/artworks')
    } catch (error) {
      setNotice(error.message)
    }
  }

  return (
    <div className="panel" style={{ maxWidth: '460px', margin: '0 auto' }}>
      <div className="section-title">Welcome back</div>
      <p className="helper">Sign in to bid, watch, and manage auctions.</p>
      {notice && <div className="notice error">{notice}</div>}
      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          required
        />
        <input
          className="input"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          required
        />
        <button className="button primary" type="submit">
          Sign in
        </button>
      </form>
      <p className="helper" style={{ marginTop: '16px' }}>
        New here? <Link to="/register">Create an account</Link>.
      </p>
    </div>
  )
}
