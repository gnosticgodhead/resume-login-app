import { ChevronLeftIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

/** Экран мобильного приложения: колонка на всю высоту, боковые поля 16 px. */
export function Screen({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cn(
        'flex min-h-dvh flex-col px-gutter pt-[max(env(safe-area-inset-top),16px)] pb-[max(env(safe-area-inset-bottom),24px)]',
        className,
      )}
      {...props}
    />
  )
}

export function ScreenTitle({ title, subtitle }: { title: string; subtitle?: ReactNode }) {
  return (
    <header className="space-y-2">
      <h1 className="text-large-title">{title}</h1>
      {subtitle && <p className="text-body text-muted-foreground">{subtitle}</p>}
    </header>
  )
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Назад"
      className="mb-8 flex size-11 items-center justify-center rounded-full bg-linear-to-b from-[#eeeeee] to-surface text-foreground shadow-[0_1px_4px_rgb(0_0_0/0.12)] transition-colors outline-none hover:from-[#e4e4e4] focus-visible:ring-3 focus-visible:ring-ring/30"
    >
      <ChevronLeftIcon className="size-6" />
    </button>
  )
}

export function FieldLabel(props: ComponentProps<typeof Label>) {
  return <Label className="text-caption font-medium text-muted-foreground" {...props} />
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="text-caption font-semibold text-destructive">
      {children}
    </p>
  )
}
