import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

// Автопроверка доступности (axe-core, правила WCAG 2.1 A и AA) на каждом
// экране сценария, включая состояния ошибок: контраст, подписи полей,
// роли и названия кнопок, язык страницы.

async function expectNoViolations(page: Page, screen: string) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  const summary = violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
  )
  expect(summary, `нарушения доступности на экране «${screen}»`).toEqual([])
}

test('доступность всех экранов сценария', async ({ page }) => {
  await page.goto('./')
  await expectNoViolations(page, 'Онбординг')

  await page.getByRole('button', { name: 'Войти' }).click()
  await expectNoViolations(page, 'Вход')

  await page.getByRole('button', { name: 'Продолжить с почтой' }).click()
  await page.getByLabel('Почта').fill('anna.mail.ru')
  await page.getByLabel('Почта').blur()
  await expect(page.getByRole('alert')).toBeVisible()
  await expectNoViolations(page, 'Ввод почты — ошибка')

  await page.getByLabel('Почта').fill('anna@mail.ru')
  await page.getByRole('button', { name: 'Получить код' }).click()
  await page.getByLabel('Код из письма').fill('000000')
  await expect(page.getByText(/Неверный код/i)).toBeVisible()
  await expectNoViolations(page, 'Ввод кода — неверный код')

  await page.getByLabel('Код из письма').fill('123456')
  await expect(page.getByLabel('Имя')).toBeVisible()
  await expectNoViolations(page, 'Как вас зовут?')

  await page.getByLabel('Имя').fill('Анна')
  await page.getByRole('button', { name: 'Далее' }).click()
  await expect(page.getByRole('heading', { name: 'Анна' })).toBeVisible()
  await expectNoViolations(page, 'Профиль')

  await page.getByRole('button', { name: 'Изменить имя' }).click()
  await expectNoViolations(page, 'Профиль — изменение имени')
})

test('сценарий проходится с клавиатуры', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Войти' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: 'Продолжить с почтой' }).focus()
  await page.keyboard.press('Enter')
  await page.keyboard.type('anna@mail.ru') // поле в фокусе сразу
  await page.keyboard.press('Enter')
  await expect(page.getByLabel('Код из письма')).toBeFocused()
  await page.keyboard.type('123456')
  await expect(page.getByLabel('Имя')).toBeFocused()
  await page.keyboard.type('Анна')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Анна' })).toBeVisible()
})
