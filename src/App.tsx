import type { ReactNode } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useSession } from './context/SessionContext'
import IntroSplash from './pages/IntroSplash'
import AuthWelcome from './pages/AuthWelcome'
import PhoneEntry from './pages/PhoneEntry'
import VerifyOtp from './pages/VerifyOtp'
import OnboardingWelcome from './pages/OnboardingWelcome'
import OnboardingGoals from './pages/OnboardingGoals'
import OnboardingStart from './pages/OnboardingStart'
import OnboardingFocus from './pages/OnboardingFocus'
import OnboardingProfile from './pages/OnboardingProfile'
import PremiumOffer from './pages/PremiumOffer'
import PremiumOffer2 from './pages/PremiumOffer2'
import AppShell from './pages/AppShell'
import HomeScreen from './pages/HomeScreen'
import MeditationsScreen from './pages/MeditationsScreen'
import CommunityScreen from './pages/CommunityScreen'
import PostScreen from './pages/PostScreen'

function RequireAuth() {
  const { session } = useSession()
  if (!session.authComplete) return <Navigate to="/auth" replace />
  return <Outlet />
}

function RequireOnboardingDone({ children }: { children: ReactNode }) {
  const { session } = useSession()
  if (!session.onboardingComplete) return <Navigate to="/onboarding/welcome" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IntroSplash />} />
      <Route path="/auth" element={<AuthWelcome />} />
      <Route path="/auth/phone" element={<PhoneEntry />} />
      <Route path="/auth/verify" element={<VerifyOtp />} />

      <Route path="/onboarding" element={<RequireAuth />}>
        <Route path="welcome" element={<OnboardingWelcome />} />
        <Route path="goals" element={<OnboardingGoals />} />
        <Route path="start" element={<OnboardingStart />} />
        <Route path="focus" element={<OnboardingFocus />} />
        <Route path="profile" element={<OnboardingProfile />} />
        <Route path="premium" element={<PremiumOffer />} />
        <Route path="premium-2" element={<PremiumOffer2 />} />
      </Route>

      <Route
        path="/app"
        element={
          <RequireOnboardingDone>
            <AppShell />
          </RequireOnboardingDone>
        }
      >
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<HomeScreen />} />
        <Route path="meditations" element={<MeditationsScreen />} />
        <Route path="community" element={<CommunityScreen />} />
        <Route path="community/post" element={<PostScreen />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
