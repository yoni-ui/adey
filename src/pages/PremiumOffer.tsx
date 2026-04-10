import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'

export default function PremiumOffer() {
  const nav = useNavigate()
  const { completeOnboarding } = useSession()
  return (
    <div className="mobile-app">
      <div className="screen" style={{ background: 'linear-gradient(180deg, #1a2744 0%, #243352 35%, #fff 35%)' }}>
        <StatusBar variant="light" />
        <div style={{ padding: '32px 28px 24px', color: '#fff', textAlign: 'center' }}>
          <p style={{ opacity: 0.85, margin: '0 0 8px', fontSize: '0.9rem' }}>Unlock the full Adey experience</p>
          <h2 style={{ fontSize: '1.75rem', margin: 0, lineHeight: 1.2 }}>Premium Offer</h2>
        </div>
        <div style={{ flex: 1, padding: '24px 28px' }}>
          <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--black)', lineHeight: 1.8 }}>
            <li>Unlimited guided sessions</li>
            <li>Advanced mood insights</li>
            <li>Priority community features</li>
            <li>Ad-free, calmer space</li>
          </ul>
        </div>
        <div style={{ padding: '12px 28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button type="button" className="btn-primary" onClick={() => nav('/onboarding/premium-2')}>
            <span>See plans</span>
          </button>
          <button
            type="button"
            style={{ color: 'var(--body-gray)', fontWeight: 600 }}
            onClick={() => {
              completeOnboarding({ premium: false })
              nav('/app/home', { replace: true })
            }}
          >
            Maybe later
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
