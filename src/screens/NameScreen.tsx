import { useState, type FormEvent } from 'react'
import { FieldError, FieldLabel, Screen, ScreenTitle } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { wait } from '@/lib/auth'
import { useMounted } from '@/lib/useMounted'
import { NAME_MAX_LENGTH, capitalizeFirst, getNameError, isNameValid } from '@/lib/validation'

export function NameScreen({ onSave }: { onSave: (name: string) => void }) {
  const [value, setValue] = useState('')
  const [saving, setSaving] = useState(false)
  const isMounted = useMounted()

  const error = getNameError(value)
  const valid = isNameValid(value)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!valid || saving) return
    setSaving(true)
    await wait(500)
    if (isMounted()) onSave(value.trim())
  }

  return (
    // Кнопки «Назад» нет: почта подтверждена, аккаунт уже создан.
    <Screen className="pt-[max(env(safe-area-inset-top),72px)]">
      <ScreenTitle title="Как вас зовут?" subtitle="Имя можно изменить в профиле." />

      <form onSubmit={submit} noValidate className="mt-6 flex flex-1 flex-col">
        <div className="space-y-2">
          <FieldLabel htmlFor="name">Имя</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            autoCapitalize="sentences"
            enterKeyHint="done"
            placeholder="Иван Иванов"
            autoFocus
            maxLength={NAME_MAX_LENGTH}
            value={value}
            readOnly={saving}
            onChange={(e) => setValue(capitalizeFirst(e.target.value))}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'name-error' : undefined}
          />
          {error && <FieldError id="name-error">{error}</FieldError>}
        </div>

        <div className="mt-auto pt-10">
          <Button type="submit" disabled={!valid} loading={saving}>
            Далее
          </Button>
        </div>
      </form>
    </Screen>
  )
}
