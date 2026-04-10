import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'

export default function IntroSplash() {
  const nav = useNavigate()
  return (
    <div className="mobile-app">
      <div className="screen" style={{ background: 'linear-gradient(165deg, #7adf8f 0%, #32b453 42%, #e8f8ec 42%, #fff 58%)' }}>
        <StatusBar variant="light" />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 28px 0' }}>
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '8rem',
              filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.12))',
            }}
            aria-hidden
          >
            🌼
          </div>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h1 style={{ fontSize: '2.25rem', margin: '0 0 8px', letterSpacing: '-0.03em' }}>Adey</h1>
            <p className="gradient-brand-text" style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0 }}>
              Bloom Your Day.
            </p>
          </div>
          <button type="button" className="btn-primary" style={{ marginBottom: 24 }} onClick={() => nav('/auth')}>
            <span>Get started</span>
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
