import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { resetCodeStatesForTests } from './lib/auth'

const WAIT = { timeout: 5000 }

beforeEach(() => resetCodeStatesForTests())

/** Онбординг → вход → почта → код. Возвращает userEvent для дальнейших шагов. */
async function signIn(email: string, code = '123456') {
  const user = userEvent.setup()
  render(<App />)
  const onboardingLogin = screen.queryByRole('button', { name: 'Войти' })
  if (onboardingLogin) await user.click(onboardingLogin)
  await user.click(await screen.findByRole('button', { name: 'Продолжить с почтой' }))
  await user.type(screen.getByLabelText('Почта'), email)
  await user.click(screen.getByRole('button', { name: 'Получить код' }))
  const codeInput = await screen.findByLabelText('Код из письма', {}, WAIT)
  await user.type(codeInput, code)
  return user
}

describe('smoke: основной сценарий «Первый запуск и вход»', () => {
  it('первый запуск показывает онбординг', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
  })

  it('новый пользователь проходит путь до профиля, данные переживают перезагрузку', async () => {
    const user = await signIn('anna@mail.ru')

    await user.type(await screen.findByLabelText('Имя', {}, WAIT), 'анна')
    await user.click(screen.getByRole('button', { name: 'Далее' }))

    expect(await screen.findByRole('heading', { name: 'Анна' }, WAIT)).toBeInTheDocument()
    expect(screen.getByText('anna@mail.ru')).toBeInTheDocument()

    // «Перезагрузка страницы»: приложение монтируется заново из localStorage.
    const { unmount } = render(<App />)
    expect(screen.getAllByRole('heading', { name: 'Анна' })).toHaveLength(2)
    unmount()
  })

  it('неверный код показывает ошибку и не пускает дальше', async () => {
    await signIn('anna@mail.ru', '000000')
    expect(await screen.findByText(/Неверный код/i, {}, WAIT)).toBeInTheDocument()
    expect(screen.queryByLabelText('Имя')).not.toBeInTheDocument()
  })

  it('неверный формат почты: подсказка, код не отправляется', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Войти' }))
    await user.click(screen.getByRole('button', { name: 'Продолжить с почтой' }))
    await user.type(screen.getByLabelText('Почта'), 'anna.mail.ru')
    await user.tab()
    expect(screen.getByText(/не хватает «@»/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Получить код' })).toBeDisabled()
  })

  it('второй аккаунт не видит данные первого', async () => {
    let user = await signIn('anna@mail.ru')
    await user.type(await screen.findByLabelText('Имя', {}, WAIT), 'Анна')
    await user.click(screen.getByRole('button', { name: 'Далее' }))
    await user.click(await screen.findByRole('button', { name: 'Выйти' }, WAIT))

    // После выхода — экран «Вход», без онбординга.
    expect(screen.getByRole('button', { name: 'Продолжить с почтой' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Продолжить с почтой' }))
    await user.type(screen.getByLabelText('Почта'), 'boris@mail.ru')
    await user.click(screen.getByRole('button', { name: 'Получить код' }))
    user = userEvent.setup()
    await user.type(await screen.findByLabelText('Код из письма', {}, WAIT), '123456')

    // Новый пользователь попадает на ввод имени, а не в профиль Анны.
    expect(await screen.findByLabelText('Имя', {}, WAIT)).toHaveValue('')
    expect(screen.queryByText('Анна')).not.toBeInTheDocument()
    expect(screen.queryByText('anna@mail.ru')).not.toBeInTheDocument()
  })

  it('имя можно изменить в профиле, новое имя сохраняется после перезагрузки', async () => {
    const user = await signIn('anna@mail.ru')
    await user.type(await screen.findByLabelText('Имя', {}, WAIT), 'Анна')
    await user.click(screen.getByRole('button', { name: 'Далее' }))

    await user.click(await screen.findByRole('button', { name: 'Изменить имя' }, WAIT))
    const input = screen.getByLabelText('Новое имя')
    expect(input).toHaveValue('Анна')
    // Без изменений сохранять нечего.
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeDisabled()

    await user.clear(input)
    await user.type(input, 'мария')
    await user.click(screen.getByRole('button', { name: 'Сохранить' }))

    expect(await screen.findByRole('heading', { name: 'Мария' }, WAIT)).toBeInTheDocument()
    expect(screen.queryByLabelText('Новое имя')).not.toBeInTheDocument()

    const { unmount } = render(<App />)
    expect(screen.getAllByRole('heading', { name: 'Мария' })).toHaveLength(2)
    unmount()
  })

  it('изменение имени: недопустимые символы и отмена', async () => {
    const user = await signIn('anna@mail.ru')
    await user.type(await screen.findByLabelText('Имя', {}, WAIT), 'Анна')
    await user.click(screen.getByRole('button', { name: 'Далее' }))
    await user.click(await screen.findByRole('button', { name: 'Изменить имя' }, WAIT))

    const input = screen.getByLabelText('Новое имя')
    await user.clear(input)
    await user.type(input, 'Анна123')
    expect(screen.getByRole('alert')).toHaveTextContent('только буквы')
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Отмена' }))
    expect(screen.getByRole('heading', { name: 'Анна' })).toBeInTheDocument()
    expect(screen.queryByLabelText('Новое имя')).not.toBeInTheDocument()
  })
})
