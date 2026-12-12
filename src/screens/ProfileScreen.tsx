import { FolderOpenIcon, PencilIcon } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { FieldError, FieldLabel, Screen } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { wait } from '@/lib/auth'
import type { User } from '@/lib/storage'
import { useMounted } from '@/lib/useMounted'
import { NAME_MAX_LENGTH, capitalizeFirst, getNameError, isNameValid } from '@/lib/validation'

type Props = {
  user: User
  onLogout: () => void
  onRename: (name: string) => void
}

/** Профиль: имя (можно изменить), почта и кнопка «Выйти». */
export function ProfileScreen({ user, onLogout, onRename }: Props) {
  const name = user.name ?? ''
  const [editing, setEditing] = useState(false)

  return (
    <Screen className="pt-[max(env(safe-area-inset-top),40px)]">
      <p className="text-subhead font-semibold text-muted-foreground">Профиль</p>

      <div className="mt-6 flex items-center gap-4">
        <div
          aria-hidden
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-folder-lime text-title text-foreground"
        >
          {name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-title break-words">{name}</h1>
          <p className="truncate text-subhead text-muted-foreground">{user.email}</p>
        </div>
        {!editing && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Изменить имя"
            onClick={() => setEditing(true)}
          >
            <PencilIcon className="size-5" />
          </Button>
        )}
      </div>

      {editing && (
        <RenameForm
          initialName={name}
          onCancel={() => setEditing(false)}
          onSave={(next) => {
            onRename(next)
            setEditing(false)
            toast('Имя сохранено')
          }}
        />
      )}

      <div className="mt-8 flex flex-col items-center gap-3 rounded-folder border-2 border-dashed border-cell-border px-6 py-10 text-center">
        <FolderOpenIcon className="size-8 text-muted-foreground" aria-hidden />
        <p className="text-subhead text-muted-foreground">
          Здесь появятся учёба, опыт работы и проекты. Заполнение профиля — в следующей версии.
        </p>
      </div>

      <div className="mt-auto pt-10">
        <Button variant="destructive" onClick={onLogout}>
          Выйти
        </Button>
      </div>
    </Screen>
  )
}

type RenameFormProps = {
  initialName: string
  onCancel: () => void
  onSave: (name: string) => void
}

/** Те же правила, что на экране «Как вас зовут?». */
function RenameForm({ initialName, onCancel, onSave }: RenameFormProps) {
  const [value, setValue] = useState(initialName)
  const [saving, setSaving] = useState(false)
  const isMounted = useMounted()

  const error = getNameError(value)
  const trimmed = value.trim()
  const changed = trimmed !== initialName
  const canSave = isNameValid(value) && changed

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!canSave || saving) return
    setSaving(true)
    await wait(400)
    if (isMounted()) onSave(trimmed)
  }

  return (
    <form onSubmit={submit} noValidate className="mt-6 space-y-4" aria-label="Изменение имени">
      <div className="space-y-2">
        <FieldLabel htmlFor="rename">Новое имя</FieldLabel>
        <Input
          id="rename"
          autoComplete="name"
          autoCapitalize="sentences"
          enterKeyHint="done"
          autoFocus
          maxLength={NAME_MAX_LENGTH}
          value={value}
          readOnly={saving}
          onChange={(e) => setValue(capitalizeFirst(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onCancel()
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'rename-error' : undefined}
        />
        {error && <FieldError id="rename-error">{error}</FieldError>}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
          Отмена
        </Button>
        <Button type="submit" disabled={!canSave} loading={saving}>
          Сохранить
        </Button>
      </div>
    </form>
  )
}
