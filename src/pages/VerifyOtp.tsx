import { Navigate, useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'
import { useRef, useState } from 'react'

export default function VerifyOtp() {
  const nav = useNavigate()
  const { completeAuth, session } = useSession()
  const phone = session.phone
  const [digits, setDigits] = useState(['', '', '', ''])
  const inputs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]

  function update(i: number, v: string) {
    const d = v.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[i] = d
    setDigits(next)
    if (d && i < 3) inputs[i + 1].current?.focus()
  }

  const ready = digits.every(Boolean)

  if (session.authComplete) return <Navigate to="/onboarding/welcome" replace />

  return (
    <div className="mobile-app">
      <div className="screen" style={{ background: 'linear-gradient(180deg, #59cf77 0%, #32b453 20%, #fff 20%)' }}>
        <StatusBar variant="light" />
        <div style={{ padding: '24px 28px', flex: 1 }}>
          <button type="button" className="icon-btn" style={{ marginBottom: 20 }} aria-label="Back" onClick={() => nav('/auth/phone')}>
            ←
          </button>
          <h2 style={{ fontSize: '1.5rem', marginBottom: 16 }}>Verify Account</h2>
          <p style={{ color: 'var(--body-gray)', lineHeight: 1.45, marginBottom: 28 }}>
            Verify your phone number <strong>+251 9 •• •• {phone.slice(-3) || 'xxx'}</strong>
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', marginBottom: 20 }}>
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                ref={inputs[i]}
                className="otp-box"
                value={digits[i]}
                onChange={(e) => update(i, e.target.value)}
                inputMode="numeric"
                maxLength={1}
                aria-label={`Digit ${i + 1}`}
                style={{
                  width: '22%',
                  aspectRatio: '1',
                  textAlign: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  border: '3px solid var(--border-fill)',
                  borderRadius: 16,
                }}
              />
            ))}
          </div>
          <button type="button" style={{ background: 'none', border: 'none', color: 'var(--brand-green)', fontWeight: 600, padding: 0, marginBottom: 32 }}>
            ኮድ እንደገና ላክ
          </button>
          <button
            type="button"
            className="btn-primary"
            disabled={!ready}
            onClick={() => {
              completeAuth()
              nav('/onboarding/welcome', { replace: true })
            }}
          >
            <span>Continue</span>
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
