import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingHeader } from '../components/OnboardingHeader'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'

const OPTIONS = [
  { id: 'sleep', label: 'Sleep & relaxation', emoji: '😴' },
  { id: 'regulate', label: 'Emotional regulation', emoji: '🎭' },
  { id: 'confidence', label: 'Self-confidence', emoji: '💪' },
  { id: 'motivation', label: 'Motivation & productivity', emoji: '🚀' },
  { id: 'relations', label: 'Relationships & connections', emoji: '🤝' },
] as const

export default function OnboardingFocus() {
  const nav = useNavigate()
  const [sel, setSel] = useState<Set<string>>(() => new Set(['sleep', 'confidence', 'motivation']))
  const toggle = (id: string) => {
    setSel((prev) => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  return (
    <div className="mobile-app">
      <div className="screen">
        <StatusBar variant="dark" />
        <div style={{ padding: '20px 24px 12px' }}>
          <OnboardingHeader filled={4} segments={4} label="4/4" backTo="/onboarding/start" />
          <h2 style={{ fontSize: '1.45rem', textAlign: 'center', margin: '12px 0 24px', lineHeight: 1.15 }}>
            What should we focus on together?
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {OPTIONS.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`selection-card ${sel.has(o.id) ? 'selected' : ''}`}
                onClick={() => toggle(o.id)}
              >
                <span className="check">{sel.has(o.id) ? '✓' : ''}</span>
                <span className="label">{o.label}</span>
                <span className="thumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', background: '#e8f8ec' }}>
                  {o.emoji}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: '20px 24px 8px', marginTop: 'auto' }}>
          <button type="button" className="btn-primary" disabled={sel.size === 0} onClick={() => nav('/onboarding/profile')}>
            <span>Finish</span>
          </button>
        </div>
        <HomeIndicator />
      </div>
    </div>
  )
}
