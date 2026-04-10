import { useNavigate, useSearchParams } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'

export default function PhoneEntry() {
  const [params] = useSearchParams()
  const mode = params.get('mode') === 'login' ? 'login' : 'register'
  const nav = useNavigate()
  const { setPhone } = useSession()

  return (
    <div className="mobile-app">
      <div className="screen" style={{ background: 'linear-gradient(180deg, #59cf77 0%, #32b453 22%, #fff 22%)' }}>
        <StatusBar variant="light" />
        <div style={{ padding: '24px 28px', flex: 1 }}>
          <button type="button" className="icon-btn" style={{ marginBottom: 20 }} aria-label="Back" onClick={() => nav('/auth')}>
            ←
          </button>
          <h2 style={{ fontSize: '1.5rem', marginBottom: 24 }}>Add your account</h2>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--body-gray)', marginBottom: 8 }}>Phone Number</label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '3px solid var(--border-fill)',
              borderRadius: 16,
              padding: '12px 14px',
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>🇪🇹</span>
            <span style={{ color: 'var(--body-gray)' }}>▼</span>
            <input
              type="tel"
              inputMode="numeric"
              placeholder="09xxxxxxxx"
              defaultValue="0946336543"
              style={{ border: 'none', flex: 1, fontSize: '1.1rem', outline: 'none' }}
              aria-label="Phone number"
            />
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setPhone('0946336543')
              nav('/auth/verify')
            }}
          >
            <span>Get Code</span>
          </button>
          <p style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--body-gray)', textAlign: 'center' }}>
            {mode === 'login' ? 'Logging in' : 'New account'} · demo uses any number
          </p>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
