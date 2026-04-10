import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'

export default function OnboardingWelcome() {
  const nav = useNavigate()
  return (
    <div className="mobile-app">
      <div className="screen">
        <StatusBar variant="dark" />
        <div style={{ padding: '48px 28px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.65rem', margin: '0 0 16px' }}>Welcome to Adey!</h1>
          <p style={{ color: 'var(--body-gray)', lineHeight: 1.5, margin: 0 }}>
            Let&apos;s set up your personal space. Find a quiet moment — a few quick questions will help personalize your experience.
          </p>
        </div>
        <div
          style={{
            flex: 1,
            minHeight: 200,
            margin: '0 16px',
            borderRadius: 32,
            background: 'linear-gradient(180deg, #c8f5d4 0%, #e8fceef0 40%, #fff 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '6rem',
          }}
          aria-hidden
        >
          🧘
        </div>
        <div style={{ padding: '24px 28px 16px' }}>
          <button type="button" className="btn-primary" onClick={() => nav('/onboarding/goals')}>
            <span>Continue</span>
            <span style={{ fontSize: '1.2rem' }}>→</span>
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
