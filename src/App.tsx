import { useState } from 'react'
import { Toaster } from '@/components/ui/sonner'
import {
  clearSession,
  findUser,
  getSession,
  isOnboardingDone,
  saveUser,
  setOnboardingDone,
  setSession,
  type User,
} from '@/lib/storage'
import { CodeScreen } from '@/screens/CodeScreen'
import { EmailScreen } from '@/screens/EmailScreen'
import { LoginScreen } from '@/screens/LoginScreen'
import { NameScreen } from '@/screens/NameScreen'
import { OnboardingScreen } from '@/screens/OnboardingScreen'
import { ProfileScreen } from '@/screens/ProfileScreen'

type ScreenName = 'onboarding' | 'login' | 'email' | 'code' | 'name' | 'profile'

/** Текущий пользователь по сессии или null. */
function getSessionUser(): User | null {
  const session = getSession()
  return session ? (findUser(session.email) ?? null) : null
}

/** Куда открывать приложение при запуске. */
function getInitialScreen(): ScreenName {
  const user = getSessionUser()
  if (user) return user.name ? 'profile' : 'name'
  if (getSession()) clearSession() // сессия на несуществующего пользователя
  return isOnboardingDone() ? 'login' : 'onboarding'
}

export default function App() {
  const [screen, setScreen] = useState<ScreenName>(getInitialScreen)
  const [email, setEmail] = useState('')
  const [user, setUser] = useState<User | null>(getSessionUser)

  const handleVerified = () => {
    // Аккаунт считается созданным сразу после подтверждения почты.
    const existing = findUser(email)
    const current = existing ?? { email, name: null }
    if (!existing) saveUser(current)
    setSession(email)
    setUser(current)
    setScreen(current.name ? 'profile' : 'name')
  }

  const handleNameSaved = (name: string) => {
    if (!user) return
    const updated = { ...user, name }
    saveUser(updated)
    setUser(updated)
    setScreen('profile')
  }

  const handleLogout = () => {
    clearSession()
    setUser(null)
    setEmail('')
    setScreen('login')
  }

  return (
    <div className="flex min-h-dvh justify-center bg-cell">
      <main className="relative w-full max-w-[440px] bg-background min-[441px]:shadow-[0_0_40px_rgb(0_0_0/0.06)]">
        {screen === 'onboarding' && (
          <OnboardingScreen
            onLogin={() => {
              setOnboardingDone()
              setScreen('login')
            }}
          />
        )}

        {screen === 'login' && (
          <LoginScreen
            onEmail={() => {
              setEmail('') // при входе с экрана «Вход» почта не сохраняется
              setScreen('email')
            }}
          />
        )}

        {screen === 'email' && (
          <EmailScreen
            initialEmail={email}
            onBack={() => setScreen('login')}
            onCodeSent={(value) => {
              setEmail(value)
              setScreen('code')
            }}
          />
        )}

        {screen === 'code' && (
          <CodeScreen email={email} onBack={() => setScreen('email')} onVerified={handleVerified} />
        )}

        {screen === 'name' && <NameScreen onSave={handleNameSaved} />}

        {screen === 'profile' && user && (
          <ProfileScreen user={user} onLogout={handleLogout} onRename={handleNameSaved} />
        )}
      </main>

      <Toaster theme="light" position="top-center" />
    </div>
  )
}
