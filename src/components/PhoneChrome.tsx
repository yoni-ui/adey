export function StatusBar({ variant = 'dark' }: { variant?: 'light' | 'dark' }) {
  return (
    <header className={`status-bar ${variant}`} aria-hidden>
      <span>9:41</span>
      <span className="status-icons" aria-hidden>
        ●●●● <span style={{ marginLeft: 4 }}>📶</span>
        <span>🔋</span>
      </span>
    </header>
  )
}

export function HomeIndicator() {
  return <div className="home-indicator" aria-hidden />
}
