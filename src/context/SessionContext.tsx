import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react'

const STORAGE_KEY = 'adey-session-v1'

export type SessionState = {
  authComplete: boolean
  onboardingComplete: boolean
  isPremium: boolean
  nickname: string
  phone: string
}

const defaultState: SessionState = {
  authComplete: false,
  onboardingComplete: false,
  isPremium: false,
  nickname: '',
  phone: '',
}

function read(): SessionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultState }
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return { ...defaultState }
  }
}

function write(state: SessionState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

let memory = read()
const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function getSnapshot() {
  return memory
}

function emit() {
  listeners.forEach((l) => l())
}

function setSession(partial: Partial<SessionState>) {
  memory = { ...memory, ...partial }
  write(memory)
  emit()
}

type Ctx = {
  session: SessionState
  completeAuth: () => void
  completeOnboarding: (opts?: { premium?: boolean }) => void
  setNickname: (n: string) => void
  setPhone: (p: string) => void
  resetAll: () => void
}

const SessionContext = createContext<Ctx | null>(null)

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const session = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  const completeAuth = useCallback(() => {
    setSession({ authComplete: true })
  }, [])

  const completeOnboarding = useCallback((opts?: { premium?: boolean }) => {
    setSession({
      onboardingComplete: true,
      isPremium: opts?.premium ?? session.isPremium,
    })
  }, [session.isPremium])

  const setNickname = useCallback((nickname: string) => {
    setSession({ nickname })
  }, [])

  const setPhone = useCallback((phone: string) => {
    setSession({ phone })
  }, [])

  const resetAll = useCallback(() => {
    memory = { ...defaultState }
    write(memory)
    emit()
  }, [])

  const value = useMemo(
    () => ({
      session,
      completeAuth,
      completeOnboarding,
      setNickname,
      setPhone,
      resetAll,
    }),
    [session, completeAuth, completeOnboarding, setNickname, setPhone, resetAll],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const c = useContext(SessionContext)
  if (!c) throw new Error('useSession outside SessionProvider')
  return c
}
