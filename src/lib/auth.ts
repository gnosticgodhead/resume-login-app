// Заглушка «сервера» входа по коду. Письма не отправляются.
// Таймер и счётчик попыток хранятся в памяти и привязаны к почте:
// возврат на экран почты их не сбрасывает, перезагрузка страницы — сбрасывает.

export const VALID_CODE = '123456'
export const CODE_LENGTH = 6
export const RESEND_SECONDS = 60
export const MAX_ATTEMPTS = 5

export type CodeState = {
  sentAt: number
  attempts: number
}

const codeStates = new Map<string, CodeState>()

export const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Отправляет код, если для этой почты он ещё не отправлялся. */
export async function requestCode(email: string): Promise<CodeState> {
  const existing = codeStates.get(email)
  if (existing) return existing
  await wait(700)
  return sendNewCode(email)
}

/** Новый код: таймер запускается заново, неверные попытки обнуляются. */
export function sendNewCode(email: string): CodeState {
  const state = { sentAt: Date.now(), attempts: 0 }
  codeStates.set(email, state)
  return state
}

export function getCodeState(email: string): CodeState {
  return codeStates.get(email) ?? sendNewCode(email)
}

export type VerifyResult =
  | { ok: true }
  | { ok: false; state: CodeState }

export async function verifyCode(email: string, code: string): Promise<VerifyResult> {
  await wait(600)
  const current = getCodeState(email)
  if (current.attempts < MAX_ATTEMPTS && code === VALID_CODE) {
    return { ok: true }
  }
  const state = { ...current, attempts: current.attempts + 1 }
  codeStates.set(email, state)
  return { ok: false, state }
}

export function secondsUntilResend(state: CodeState, now: number) {
  const passed = (now - state.sentAt) / 1000
  return Math.max(0, Math.ceil(RESEND_SECONDS - passed))
}

export function formatTimer(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}
