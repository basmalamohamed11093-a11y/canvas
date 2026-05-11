import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../lib/api.js'

export default function Register() {
  const navigate = useNavigate()
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Buyer',
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setNotice('')

    try {
      await api.register({
        username: form.username,
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword,
        role: form.role,
      })
      navigate('/login')
    } catch (error) {
      setNotice(error.message)
    }
  }

  return (
    <div className="panel" style={{ maxWidth: '520px', margin: '0 auto' }}>
      <div className="section-title">Join CanvasBid</div>
      <p className="helper">Choose a role and start bidding or listing art.</p>
      {notice && <div className="notice error">{notice}</div>}
      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Username"
          value={form.username}
          onChange={(event) => setForm((prev) => ({ ...prev, username: event.target.value }))}
          required
        />
        <input
          className="input"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          required
        />
        <div className="form-row">
          <input
            className="input"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />
          <input
            className="input"
            placeholder="Confirm password"
            type="password"
            value={form.confirmPassword}
            onChange={(event) => setForm((prev) => ({ ...prev, confirmPassword: event.target.value }))}
            required
          />
        </div>
        <select
          className="select"
          value={form.role}
          onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
        >
          <option value="Buyer">Buyer</option>
          <option value="Artist">Artist</option>
        </select>
        <button className="button primary" type="submit">
          Create account
        </button>
      </form>
      <p className="helper" style={{ marginTop: '16px' }}>
        Already registered? <Link to="/login">Sign in</Link>.
      </p>
    </div>
  )
}
