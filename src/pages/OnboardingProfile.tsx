import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingHeader } from '../components/OnboardingHeader'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'

export default function OnboardingProfile() {
  const nav = useNavigate()
  const { setNickname } = useSession()
  const [nick, setNick] = useState('Adey343')

  return (
    <div className="mobile-app">
      <div className="screen">
        <StatusBar variant="dark" />
        <div style={{ padding: '20px 24px 12px' }}>
          <OnboardingHeader filled={4} segments={4} label="5/5" backTo="/onboarding/focus" />
          <h2 style={{ fontSize: '1.5rem', textAlign: 'center', margin: '12px 0 8px' }}>Tell us about you</h2>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #c8f5d4, #59cf77)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
              }}
              aria-hidden
            >
              🌼
            </div>
          </div>
          <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 8 }}>Nick name</label>
          <input
            value={nick}
            onChange={(e) => setNick(e.target.value)}
            style={{
              width: '100%',
              padding: '16px 18px',
              borderRadius: 16,
              border: '3px solid var(--border-fill)',
              fontSize: '1.05rem',
              marginBottom: 20,
            }}
          />
          <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 8 }}>Birth date</label>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            {['DD', 'MM', 'YYYY'].map((ph) => (
              <input
                key={ph}
                placeholder={ph}
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: 16,
                  border: '3px solid var(--border-fill)',
                  textAlign: 'center',
                }}
              />
            ))}
          </div>
          <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 8 }}>Gender</label>
          <div style={{ display: 'flex', gap: 10 }}>
            {['Female', 'Male', 'Other'].map((g) => (
              <button
                key={g}
                type="button"
                style={{
                  flex: 1,
                  padding: '14px 8px',
                  borderRadius: 16,
                  border: '3px solid var(--border-fill)',
                  background: '#fff',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: '20px 24px 8px', marginTop: 'auto' }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              setNickname(nick)
              nav('/onboarding/premium')
            }}
          >
            <span>Continue</span>
            <span>→</span>
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
