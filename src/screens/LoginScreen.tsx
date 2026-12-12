import { toast } from 'sonner'
import { Screen, ScreenTitle } from '@/components/layout'
import { Button } from '@/components/ui/button'

const soon = () => toast('Скоро будет доступно')

export function LoginScreen({ onEmail }: { onEmail: () => void }) {
  return (
    <Screen className="pt-[max(env(safe-area-inset-top),72px)]">
      <ScreenTitle
        title="Вход"
        subtitle="Аккаунт нужен, чтобы данные профиля и резюме не потерялись и были доступны на другом устройстве."
      />

      <div className="mt-auto flex flex-col gap-3.5 pt-10">
        <Button onClick={onEmail}>Продолжить с почтой</Button>
        <Button variant="ink" onClick={soon}>
          Продолжить с Apple
        </Button>
        <Button variant="ink" onClick={soon}>
          Продолжить с Google
        </Button>

        <p className="px-4 pt-2.5 text-center text-caption text-muted-foreground">
          Продолжая, вы принимаете{' '}
          <button type="button" onClick={soon} className="underline underline-offset-2">
            Условия использования
          </button>{' '}
          и{' '}
          <button type="button" onClick={soon} className="underline underline-offset-2">
            Политику конфиденциальности
          </button>
        </p>
      </div>
    </Screen>
  )
}
