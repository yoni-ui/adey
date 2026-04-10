import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'

export default function HomeScreen() {
  const nav = useNavigate()
  const { session } = useSession()
  const name = session.nickname || 'friend'

  return (
    <div className="screen">
      <StatusBar variant="dark" />
      <div style={{ padding: '20px 24px 12px' }}>
        <p style={{ color: 'var(--body-gray)', margin: '0 0 4px', fontSize: '0.95rem' }}>Good morning,</p>
        <h1 style={{ fontSize: '1.65rem', margin: 0 }}>{name} 🌼</h1>
        {session.isPremium ? (
          <span
            style={{
              display: 'inline-block',
              marginTop: 10,
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--brand-green)',
              background: '#e8f8ec',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            Premium
          </span>
        ) : null}
      </div>
      <div style={{ padding: '8px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button
          type="button"
          onClick={() => nav('/app/meditations')}
          style={{
            textAlign: 'left',
            padding: 20,
            borderRadius: 20,
            border: 'none',
            background: 'linear-gradient(135deg, #e8f8ec, #c8f5d4)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <strong style={{ display: 'block', marginBottom: 4 }}>Today&apos;s calm</strong>
            <span style={{ color: 'var(--body-gray)', fontSize: '0.9rem' }}>5 min · Breathing reset</span>
          </div>
          <span style={{ fontSize: '2rem' }}>▶️</span>
        </button>
        <button
          type="button"
          style={{
            textAlign: 'left',
            padding: 20,
            borderRadius: 20,
            border: '3px solid var(--border-fill)',
            background: '#fff',
          }}
        >
          <strong style={{ display: 'block', marginBottom: 4 }}>Log your mood</strong>
          <span style={{ color: 'var(--body-gray)', fontSize: '0.9rem' }}>Takes under a minute</span>
        </button>
        <button
          type="button"
          onClick={() => nav('/app/community')}
          style={{
            textAlign: 'left',
            padding: 20,
            borderRadius: 20,
            border: '3px solid var(--border-fill)',
            background: '#fff',
          }}
        >
          <strong style={{ display: 'block', marginBottom: 4 }}>Community highlights</strong>
          <span style={{ color: 'var(--body-gray)', fontSize: '0.9rem' }}>See what others are sharing</span>
        </button>
      </div>
      <HomeIndicator />
    </div>
  )
}
