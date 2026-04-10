import { useNavigate } from 'react-router-dom'
import { HomeIndicator, StatusBar } from '../components/PhoneChrome'
import { useSession } from '../context/SessionContext'

export default function CommunityScreen() {
  const nav = useNavigate()
  const { session } = useSession()

  return (
    <div className="screen">
      <StatusBar variant="dark" />
      <div style={{ padding: '20px 24px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Community</h1>
        <button
          type="button"
          className="btn-primary"
          style={{ width: 'auto', padding: '10px 18px', fontSize: '0.85rem' }}
          onClick={() => nav('/app/community/post')}
        >
          <span>New post</span>
        </button>
      </div>
      {!session.isPremium && (
        <div
          style={{
            margin: '0 24px 12px',
            padding: 14,
            borderRadius: 16,
            background: 'linear-gradient(90deg, #fff5e6, #fff)',
            border: '2px solid #ffd699',
            fontSize: '0.88rem',
          }}
        >
          <strong>Free plan</strong> — upgrade for highlighted posts &amp; extra reactions.
        </div>
      )}
      <div style={{ padding: '8px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <article
          style={{
            padding: 18,
            borderRadius: 20,
            border: '3px solid var(--border-fill)',
            background: '#fff',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <strong>@mariaaah</strong>
            <span style={{ color: 'var(--body-gray)', fontSize: '0.85rem' }}>12m</span>
          </div>
          <p style={{ margin: 0, lineHeight: 1.45 }}>
            Today I managed to get out of bed even though all I wanted to do was sleep. Sometimes, that&apos;s progress too. 😊
          </p>
          <div style={{ display: 'flex', gap: 20, marginTop: 14, color: 'var(--body-gray)', fontSize: '0.85rem' }}>
            <span>💬 5</span>
            <span>🔁 1</span>
            <span>❤️ 15</span>
          </div>
        </article>
        <article
          style={{
            padding: 18,
            borderRadius: 20,
            border: '3px solid var(--border-fill)',
            background: '#fff',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <strong>@adeyfriend</strong>
            <span style={{ color: 'var(--body-gray)', fontSize: '0.85rem' }}>1h</span>
          </div>
          <p style={{ margin: 0, lineHeight: 1.45 }}>Grateful for three deep breaths before my meeting. Small tools, big difference.</p>
          <div style={{ display: 'flex', gap: 20, marginTop: 14, color: 'var(--body-gray)', fontSize: '0.85rem' }}>
            <span>💬 2</span>
            <span>🔁 0</span>
            <span>❤️ 8</span>
          </div>
        </article>
      </div>
      <HomeIndicator />
    </div>
  )
}
