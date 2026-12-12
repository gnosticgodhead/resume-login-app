import { describe, expect, it } from 'vitest'
import { capitalizeFirst, getEmailError, isEmailValid, isNameValid, normalizeEmail } from './validation'

describe('почта', () => {
  it('принимает обычный адрес', () => {
    expect(isEmailValid('anna@mail.ru')).toBe(true)
    expect(getEmailError('anna.smirnova@gmail.com')).toBeNull()
  })

  it('пустое поле не считается ошибкой, но кнопка неактивна', () => {
    expect(getEmailError('')).toBeNull()
    expect(isEmailValid('')).toBe(false)
  })

  it.each([
    ['anna.mail.ru', 'В адресе не хватает «@». Пример: name@mail.ru'],
    ['an@na@mail.ru', 'В адресе должен быть один символ «@»'],
    ['@mail.ru', 'Добавьте имя до «@». Пример: name@mail.ru'],
    ['anna@mail', 'Проверьте часть после @, например mail.ru'],
    ['anna@mail.r', 'Проверьте часть после @, например mail.ru'],
    ['an na@mail.ru', 'Уберите пробелы из адреса'],
  ])('ошибка для «%s»', (input, message) => {
    expect(getEmailError(input)).toBe(message)
    expect(isEmailValid(input)).toBe(false)
  })

  it('слишком длинный адрес (> 254 символов) отклоняется', () => {
    const long = `${'a'.repeat(250)}@mail.ru`
    expect(getEmailError(long)).toBe('Адрес слишком длинный')
  })

  it('регистр и пробелы по краям не важны', () => {
    expect(normalizeEmail('  Anna@Mail.RU ')).toBe('anna@mail.ru')
  })
})

describe('имя', () => {
  it('принимает имя с дефисом и апострофом', () => {
    expect(isNameValid('Анна-Мария')).toBe(true)
    expect(isNameValid("O'Brien")).toBe(true)
  })

  it.each(['', '   ', '123', '<script>', '-', 'a'.repeat(51)])('отклоняет «%s»', (name) => {
    expect(isNameValid(name)).toBe(false)
  })

  it('делает первую букву заглавной', () => {
    expect(capitalizeFirst('арина')).toBe('Арина')
  })
})
