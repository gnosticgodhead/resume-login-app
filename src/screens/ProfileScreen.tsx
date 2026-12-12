import { FolderOpenIcon } from 'lucide-react'
import { Screen } from '@/components/layout'
import { Button } from '@/components/ui/button'
import type { User } from '@/lib/storage'

type Props = {
  user: User
  onLogout: () => void
}

/** Заглушка профиля: имя и кнопка «Выйти». */
export function ProfileScreen({ user, onLogout }: Props) {
  const name = user.name ?? ''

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
        <div className="min-w-0">
          <h1 className="text-title break-words">
            {name}
          </h1>
          <p className="truncate text-subhead text-muted-foreground">{user.email}</p>
        </div>
      </div>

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
