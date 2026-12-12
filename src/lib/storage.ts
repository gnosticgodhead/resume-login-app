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
  codeStates: 'codeStates',
} as const

export type StoredCodeState = { sentAt: number; attempts: number }

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

/** Состояния кода по почте. Битые записи отбрасываются. */
export function loadCodeStates(): Record<string, StoredCodeState> {
  const raw = read<unknown>(KEYS.codeStates, {})
  if (!isRecord(raw)) return {}
  const result: Record<string, StoredCodeState> = {}
  for (const [email, v] of Object.entries(raw)) {
    if (
      isRecord(v) &&
      Number.isFinite(v.sentAt) &&
      Number.isInteger(v.attempts) &&
      (v.attempts as number) >= 0
    ) {
      result[email] = { sentAt: v.sentAt as number, attempts: v.attempts as number }
    }
  }
  return result
}

export function saveCodeStates(states: Record<string, StoredCodeState>) {
  write(KEYS.codeStates, states)
}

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

/** Пользователь из хранилища: почта — строка, имя — строка или null. */
function isUser(v: unknown): v is User {
  return (
    isRecord(v) &&
    typeof v.email === 'string' &&
    (v.name === null || typeof v.name === 'string')
  )
}

/**
 * localStorage может изменить кто угодно через DevTools или расширение,
 * поэтому записи неверной формы отбрасываются, а не ломают приложение.
 */
function getUsers(): User[] {
  const users = read<unknown>(KEYS.users, [])
  return Array.isArray(users) ? users.filter(isUser) : []
}

export function findUser(email: string): User | undefined {
  return getUsers().find((user) => user.email === email)
}

export function saveUser(user: User) {
  const others = getUsers().filter((u) => u.email !== user.email)
  write(KEYS.users, [...others, user])
}

export function getSession(): Session | null {
  const session = read<unknown>(KEYS.session, null)
  return isRecord(session) && typeof session.email === 'string'
    ? { email: session.email }
    : null
}

export function setSession(email: string) {
  write(KEYS.session, { email })
}

export function clearSession() {
  remove(KEYS.session)
}
