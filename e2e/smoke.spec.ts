import { expect, test } from '@playwright/test'

// Smoke: главное, что должно работать в опубликованной версии.
// Каждый тест открывается в чистом контексте браузера (как приватное окно).

test('приложение открывается без ошибок в консоли', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
  page.on('pageerror', (err) => errors.push(err.message))

  await page.goto('./')
  await expect(page).toHaveTitle('Вход — конструктор резюме')
  await expect(page.getByRole('button', { name: 'Войти' })).toBeVisible()
  expect(errors, 'ошибки в консоли (в том числе нарушения CSP)').toEqual([])
})

test('основной сценарий: от онбординга до профиля, данные сохраняются', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Войти' }).click()
  await page.getByRole('button', { name: 'Продолжить с почтой' }).click()
  await page.getByLabel('Почта').fill('anna@mail.ru')
  await page.getByRole('button', { name: 'Получить код' }).click()
  await page.getByLabel('Код из письма').fill('123456')
  await page.getByLabel('Имя').fill('Анна')
  await page.getByRole('button', { name: 'Далее' }).click()

  await expect(page.getByRole('heading', { name: 'Анна' })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Анна' })).toBeVisible()
  await expect(page.getByText('anna@mail.ru')).toBeVisible()
})

test('ошибка: неверный код не пускает дальше', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Войти' }).click()
  await page.getByRole('button', { name: 'Продолжить с почтой' }).click()
  await page.getByLabel('Почта').fill('anna@mail.ru')
  await page.getByRole('button', { name: 'Получить код' }).click()
  await page.getByLabel('Код из письма').fill('000000')

  await expect(page.getByText(/Неверный код/i)).toBeVisible()
  await expect(page.getByLabel('Имя')).toHaveCount(0)
})
