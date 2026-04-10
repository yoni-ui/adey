import { HomeIndicator, StatusBar } from '../components/PhoneChrome'

const ITEMS = [
  { title: 'Morning Calm', sub: '10 min · Beginner', emoji: '🌅' },
  { title: 'Deep Sleep Story', sub: '18 min · Wind down', emoji: '🌙' },
  { title: 'Anxiety SOS', sub: '6 min · Grounding', emoji: '🛟' },
  { title: 'Gratitude Body Scan', sub: '12 min · Body', emoji: '✨' },
  { title: 'Focus Flow', sub: '15 min · Concentration', emoji: '🎯' },
]

export default function MeditationsScreen() {
  return (
    <div className="screen">
      <StatusBar variant="dark" />
      <div style={{ padding: '20px 24px 12px' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Meditations</h1>
        <p style={{ color: 'var(--body-gray)', margin: '8px 0 0' }}>Pick a session that fits your moment.</p>
      </div>
      <div style={{ padding: '8px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {ITEMS.map((m) => (
          <button
            key={m.title}
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: 16,
              borderRadius: 18,
              border: '3px solid var(--border-fill)',
              background: '#fff',
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: '2rem' }}>{m.emoji}</span>
            <div style={{ flex: 1 }}>
              <strong style={{ display: 'block' }}>{m.title}</strong>
              <span style={{ color: 'var(--body-gray)', fontSize: '0.85rem' }}>{m.sub}</span>
            </div>
            <span>▶</span>
          </button>
        ))}
      </div>
      <HomeIndicator />
    </div>
  )
}
