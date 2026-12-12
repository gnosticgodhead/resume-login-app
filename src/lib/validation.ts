export const EMAIL_MAX_LENGTH = 254
export const NAME_MAX_LENGTH = 50

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase()
}

/**
 * Текст подсказки для почты или null, если формат верный.
 * Пустое поле ошибкой не считается — для него просто неактивна кнопка.
 */
export function getEmailError(raw: string): string | null {
  const value = raw.trim()
  if (value === '') return null

  if (/\s/.test(value)) return 'Уберите пробелы из адреса'

  const atCount = value.split('@').length - 1
  if (atCount === 0) return 'В адресе не хватает «@». Пример: name@mail.ru'
  if (atCount > 1) return 'В адресе должен быть один символ «@»'

  const [local, domain] = value.split('@')
  if (local === '') return 'Добавьте имя до «@». Пример: name@mail.ru'

  // Домен: части через точку, после последней точки — минимум 2 буквы.
  if (!/^([^.]+\.)+\p{L}{2,}$/u.test(domain)) {
    return 'Проверьте часть после @, например mail.ru'
  }

  if (value.length > EMAIL_MAX_LENGTH) return 'Адрес слишком длинный'

  return null
}

export function isEmailValid(raw: string) {
  return raw.trim() !== '' && getEmailError(raw) === null
}

const NAME_ALLOWED = /^[\p{L}\p{M} '’-]*$/u

export function getNameError(raw: string): string | null {
  return NAME_ALLOWED.test(raw)
    ? null
    : 'Имя может содержать только буквы, пробел, дефис и апостроф'
}

export function isNameValid(raw: string) {
  const value = raw.trim()
  return (
    value.length >= 1 &&
    value.length <= NAME_MAX_LENGTH &&
    /\p{L}/u.test(value) &&
    getNameError(value) === null
  )
}

/** Первая буква имени — заглавная. */
export function capitalizeFirst(value: string) {
  return value.charAt(0).toLocaleUpperCase('ru') + value.slice(1)
}
