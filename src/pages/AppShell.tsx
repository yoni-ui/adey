import { NavLink, Outlet, useLocation } from 'react-router-dom'

const tabs = [
  { to: '/app/home', label: 'Home', icon: '🏠' },
  { to: '/app/meditations', label: 'Meditate', icon: '🧘' },
  { to: '/app/community', label: 'Community', icon: '💬' },
] as const

export default function AppShell() {
  const { pathname } = useLocation()
  const hideNav = pathname.includes('/community/post')

  return (
    <div className="mobile-app">
      <main className={hideNav ? '' : 'app-main'}>
        <Outlet />
      </main>
      {!hideNav && (
        <nav className="bottom-nav" aria-label="Main">
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span style={{ fontSize: '1.25rem' }}>{t.icon}</span>
              {t.label}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
