import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'

export default function AuthWelcome() {
  const nav = useNavigate()
  return (
    <div className="mobile-app">
      <div className="screen" style={{ background: 'linear-gradient(180deg, #59cf77 0%, #32b453 28%, #fff 28%)' }}>
        <StatusBar variant="light" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 8 }}>
          <div style={{ fontSize: '7rem', marginBottom: 8 }} aria-hidden>
            🌼
          </div>
        </div>
        <div style={{ padding: '0 28px 32px', flexShrink: 0 }}>
          <h2 style={{ fontSize: '1.65rem', textAlign: 'center', margin: '0 0 12px', lineHeight: 1.2 }}>
            Your safe space for mind and soul.
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--body-gray)', margin: '0 0 32px', lineHeight: 1.45 }}>
            Guided meditations, mood tracking, and community support — all in one app.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <button type="button" className="btn-dark" onClick={() => nav('/auth/phone?mode=register')}>
              ✉️ Register with Phone Number
            </button>
            <button type="button" className="btn-green-outline" onClick={() => nav('/auth/phone?mode=login')}>
              <span>✉️ Log in with Phone Number</span>
            </button>
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--body-gray)', marginTop: 24, lineHeight: 1.4 }}>
            By continuing, you agree to Adey&apos;s{' '}
            <a href="#terms" style={{ textDecoration: 'underline' }}>
              Terms &amp; Conditions
            </a>{' '}
            and{' '}
            <a href="#privacy" style={{ textDecoration: 'underline' }}>
              Privacy Policy
            </a>
            .
          </p>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
