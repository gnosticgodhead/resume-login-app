import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  MAX_ATTEMPTS,
  VALID_CODE,
  formatTimer,
  getCodeState,
  resetCodeStatesForTests,
  secondsUntilResend,
  sendNewCode,
  verifyCode,
} from './auth'

const EMAIL = 'anna@mail.ru'

beforeEach(() => {
  vi.useFakeTimers()
  resetCodeStatesForTests()
})
afterEach(() => vi.useRealTimers())

async function verify(code: string) {
  const promise = verifyCode(EMAIL, code)
  await vi.runAllTimersAsync()
  return promise
}

describe('вход по коду (заглушка)', () => {
  it('верный код пропускает', async () => {
    sendNewCode(EMAIL)
    expect(await verify(VALID_CODE)).toEqual({ ok: true })
  })

  it('неверный код увеличивает счётчик попыток', async () => {
    sendNewCode(EMAIL)
    const result = await verify('000000')
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.state.attempts).toBe(1)
  })

  it('после 5 ошибок даже верный код не пропускает', async () => {
    sendNewCode(EMAIL)
    for (let i = 0; i < MAX_ATTEMPTS; i++) await verify('111111')
    expect((await verify(VALID_CODE)).ok).toBe(false)
  })

  it('блокировка сохраняется после «перезагрузки страницы»', async () => {
    sendNewCode(EMAIL)
    for (let i = 0; i < MAX_ATTEMPTS; i++) await verify('111111')
    resetCodeStatesForTests() // имитация перезагрузки: состояние читается из localStorage
    expect(getCodeState(EMAIL).attempts).toBe(MAX_ATTEMPTS)
    expect((await verify(VALID_CODE)).ok).toBe(false)
  })

  it('новый код снимает блокировку и перезапускает таймер', async () => {
    sendNewCode(EMAIL)
    for (let i = 0; i < MAX_ATTEMPTS; i++) await verify('111111')
    const fresh = sendNewCode(EMAIL)
    expect(fresh.attempts).toBe(0)
    expect(secondsUntilResend(fresh, fresh.sentAt)).toBe(60)
    expect((await verify(VALID_CODE)).ok).toBe(true)
  })

  it('таймер повторной отправки', () => {
    const state = { sentAt: 0, attempts: 0 }
    expect(secondsUntilResend(state, 18_000)).toBe(42)
    expect(secondsUntilResend(state, 90_000)).toBe(0)
    expect(formatTimer(42)).toBe('0:42')
  })
})
