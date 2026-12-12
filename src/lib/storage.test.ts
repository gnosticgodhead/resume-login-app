import { describe, expect, it } from 'vitest'
import {
  clearSession,
  findUser,
  getSession,
  isOnboardingDone,
  loadCodeStates,
  saveUser,
  setOnboardingDone,
  setSession,
} from './storage'

describe('хранилище (localStorage)', () => {
  it('сохраняет пользователя и сессию', () => {
    saveUser({ email: 'anna@mail.ru', name: 'Анна' })
    setSession('anna@mail.ru')
    expect(findUser('anna@mail.ru')).toEqual({ email: 'anna@mail.ru', name: 'Анна' })
    expect(getSession()).toEqual({ email: 'anna@mail.ru' })
  })

  it('обновление имени не создаёт дубль', () => {
    saveUser({ email: 'anna@mail.ru', name: null })
    saveUser({ email: 'anna@mail.ru', name: 'Анна' })
    expect(JSON.parse(localStorage.getItem('users')!)).toHaveLength(1)
  })

  it('выход удаляет сессию, но не пользователя', () => {
    saveUser({ email: 'anna@mail.ru', name: 'Анна' })
    setSession('anna@mail.ru')
    clearSession()
    expect(getSession()).toBeNull()
    expect(findUser('anna@mail.ru')).toBeDefined()
  })

  it('онбординг запоминается', () => {
    expect(isOnboardingDone()).toBe(false)
    setOnboardingDone()
    expect(isOnboardingDone()).toBe(true)
  })

  it('битый JSON не ломает приложение', () => {
    localStorage.setItem('users', '{не json')
    localStorage.setItem('session', 'null}')
    expect(findUser('anna@mail.ru')).toBeUndefined()
    expect(getSession()).toBeNull()
  })

  it('записи неверной формы отбрасываются', () => {
    localStorage.setItem(
      'users',
      JSON.stringify([{ email: 'ok@mail.ru', name: 'Ок' }, { email: 42 }, { email: 'x@mail.ru', name: { html: '<b>' } }]),
    )
    localStorage.setItem('session', JSON.stringify({ email: ['x'] }))
    localStorage.setItem('codeStates', JSON.stringify({ 'a@b.ru': { sentAt: 'вчера', attempts: -1 } }))
    expect(findUser('ok@mail.ru')).toBeDefined()
    expect(findUser('x@mail.ru')).toBeUndefined()
    expect(getSession()).toBeNull()
    expect(loadCodeStates()).toEqual({})
  })
})
