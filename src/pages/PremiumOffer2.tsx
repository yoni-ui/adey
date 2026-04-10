import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'

export default function PremiumOffer2() {
  const nav = useNavigate()
  const { completeOnboarding } = useSession()

  function enterApp(premium: boolean) {
    completeOnboarding({ premium })
    nav('/app/home', { replace: true })
  }

  return (
    <div className="mobile-app">
      <div className="screen">
        <StatusBar variant="dark" />
        <div style={{ padding: '32px 28px 16px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.6rem', margin: '0 0 8px' }}>Choose your plan</h2>
          <p style={{ color: 'var(--body-gray)', margin: 0 }}>7-day free trial, cancel anytime.</p>
        </div>
        <div style={{ padding: '16px 24px', flex: 1 }}>
          <div
            style={{
              border: '3px solid var(--brand-green)',
              borderRadius: 24,
              padding: 24,
              background: 'linear-gradient(180deg, #f0fdf4, #fff)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <strong style={{ fontSize: '1.2rem' }}>Adey Premium</strong>
              <span style={{ fontWeight: 800, color: 'var(--brand-green)' }}>$4.99/mo</span>
            </div>
            <p style={{ color: 'var(--body-gray)', fontSize: '0.9rem', margin: '12px 0 0' }}>
              Everything in Free, plus full library & insights.
            </p>
          </div>
        </div>
        <div style={{ padding: '12px 28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button type="button" className="btn-primary" onClick={() => enterApp(true)}>
            <span>Start free trial</span>
          </button>
          <button type="button" style={{ color: 'var(--body-gray)', fontWeight: 600 }} onClick={() => enterApp(false)}>
            Continue with Free
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
