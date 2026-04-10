import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'

export default function PostScreen() {
  const nav = useNavigate()
  return (
    <div className="screen">
      <StatusBar variant="dark" />
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button type="button" className="icon-btn" aria-label="Close" onClick={() => nav(-1)}>
          ✕
        </button>
        <h1 style={{ fontSize: '1.2rem', margin: 0, flex: 1 }}>New post</h1>
        <button type="button" style={{ fontWeight: 700, color: 'var(--brand-green)' }} onClick={() => nav('/app/community')}>
          Share
        </button>
      </div>
      <div style={{ padding: '12px 24px', flex: 1 }}>
        <textarea
          placeholder="Share something kind, honest, or hopeful…"
          rows={8}
          style={{
            width: '100%',
            borderRadius: 16,
            border: '3px solid var(--border-fill)',
            padding: 16,
            fontSize: '1rem',
            resize: 'none',
            fontFamily: 'inherit',
          }}
        />
      </div>
      <HomeIndicator />
    </div>
  )
}
