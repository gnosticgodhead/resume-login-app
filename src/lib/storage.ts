// Работа с localStorage. Все чтения и записи обёрнуты в try/catch:
// в приватном режиме или при запрете хранилища приложение не должно падать.

export type User = {
  email: string
  name: string | null
}

type Session = { email: string }

const KEYS = {
  onboardingDone: 'onboardingDone',
  users: 'users',
  session: 'session',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Хранилище недоступно — работаем без сохранения.
  }
}

function remove(key: string) {
  try {
    localStorage.removeItem(key)
  } catch {
    // Хранилище недоступно.
  }
}

export function isOnboardingDone(): boolean {
  return read<boolean>(KEYS.onboardingDone, false) === true
}

export function setOnboardingDone() {
  write(KEYS.onboardingDone, true)
}

function getUsers(): User[] {
  const users = read<unknown>(KEYS.users, [])
  return Array.isArray(users) ? (users as User[]) : []
}

export function findUser(email: string): User | undefined {
  return getUsers().find((user) => user.email === email)
}

export function saveUser(user: User) {
  const others = getUsers().filter((u) => u.email !== user.email)
  write(KEYS.users, [...others, user])
}

export function getSession(): Session | null {
  const session = read<Session | null>(KEYS.session, null)
  return session && typeof session.email === 'string' ? session : null
}

export function setSession(email: string) {
  write(KEYS.session, { email })
}

export function clearSession() {
  remove(KEYS.session)
}
