import { useState, type FormEvent } from 'react'
import { BackButton, FieldError, FieldLabel, Screen, ScreenTitle } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { requestCode } from '@/lib/auth'
import { useMounted } from '@/lib/useMounted'
import { EMAIL_MAX_LENGTH, getEmailError, isEmailValid, normalizeEmail } from '@/lib/validation'

type Props = {
  initialEmail: string
  onBack: () => void
  onCodeSent: (email: string) => void
}

export function EmailScreen({ initialEmail, onBack, onCodeSent }: Props) {
  const [value, setValue] = useState(initialEmail)
  const [error, setError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const isMounted = useMounted()

  const valid = isEmailValid(value)

  // Подсказка появляется, когда пользователь закончил ввод.
  const finishInput = () => {
    const trimmed = value.trim()
    setValue(trimmed)
    setError(getEmailError(trimmed))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    if (!valid) {
      finishInput()
      return
    }
    const email = normalizeEmail(value)
    setSending(true)
    await requestCode(email)
    if (isMounted()) onCodeSent(email)
  }

  return (
    <Screen>
      <div>
        <BackButton onClick={onBack} />
      </div>
      <ScreenTitle title="Войти по почте" subtitle="Отправим код для входа. Пароль не нужен." />

      <form onSubmit={submit} noValidate className="mt-6 flex flex-1 flex-col">
        <div className="space-y-2">
          <FieldLabel htmlFor="email">Почта</FieldLabel>
          <Input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            placeholder="user@mail.ru"
            autoFocus
            maxLength={EMAIL_MAX_LENGTH}
            value={value}
            readOnly={sending}
            onChange={(e) => {
              setValue(e.target.value)
              setError(null)
            }}
            onBlur={finishInput}
            onKeyDown={(e) => {
              // При неактивной кнопке браузер не отправляет форму по Enter —
              // показываем подсказку сами.
              if (e.key === 'Enter' && !valid) {
                e.preventDefault()
                finishInput()
              }
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'email-error' : undefined}
          />
          {error && <FieldError id="email-error">{error}</FieldError>}
        </div>

        <div className="mt-auto pt-10">
          <Button type="submit" disabled={!valid} loading={sending}>
            Получить код
          </Button>
        </div>
      </form>
    </Screen>
  )
}
