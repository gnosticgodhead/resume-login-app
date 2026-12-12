import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Screen } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import { cn } from '@/lib/utils'

// Цвета папок — токены из DESIGN.md
const COLORS = {
  orange: 'var(--folder-orange)',
  lime: 'var(--folder-lime)',
  blue: 'var(--folder-blue)',
  purple: 'var(--folder-purple)',
}

const SLIDES: { title: string; text: string; art: ReactNode }[] = [
  {
    title: 'Весь опыт —\nв одном месте',
    text: 'Запишите учёбу, работу и проекты один раз. Из них соберётся резюме под любую вакансию.',
    art: <StackArt />,
  },
  {
    title: 'Разные вакансии.\nРазные акценты.',
    text: 'Выбирайте, что важно для конкретной позиции. Показывайте нужный опыт, не переписывая карьерную историю.',
    art: <VacanciesArt />,
  },
  {
    title: 'Новый проект —\nне новое резюме.',
    text: 'Добавьте свежий опыт в свою базу и используйте его в следующих откликах.',
    art: <NewProjectArt />,
  },
]

export function OnboardingScreen({ onLogin }: { onLogin: () => void }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const update = () => setCurrent(api.selectedScrollSnap())
    api.on('select', update)
    return () => {
      api.off('select', update)
    }
  }, [api])

  return (
    <Screen className="px-0">
      <Carousel setApi={setApi} aria-label="О приложении" className="flex-1">
        <CarouselContent className="ml-0">
          {SLIDES.map((slide, i) => (
            <CarouselItem
              key={slide.title}
              className="flex flex-col pl-0"
              aria-label={`Слайд ${i + 1} из ${SLIDES.length}`}
            >
              <div className="flex h-[clamp(300px,52dvh,440px)] items-center justify-center px-4">
                {slide.art}
              </div>
              <div className="space-y-2 px-4">
                <h2 className="text-title whitespace-pre-line">
                  {slide.title}
                </h2>
                <p className="text-body text-muted-foreground">
                  {slide.text}
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="mt-6 flex justify-center px-gutter" role="tablist" aria-label="Слайды">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`Слайд ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className="flex h-5 w-4 items-center justify-center"
          >
            <span
              className={cn(
                'size-2 rounded-full transition-colors',
                i === current ? 'bg-primary' : 'bg-dot',
              )}
            />
          </button>
        ))}
      </div>

      <div className="mt-8 px-gutter">
        <Button onClick={onLogin}>Войти</Button>
      </div>
    </Screen>
  )
}

/* ---------- Иллюстрации: папки из CSS ---------- */

type FolderProps = {
  color: string
  label?: ReactNode
  tabLeft?: string
  className?: string
  style?: CSSProperties
}

function Folder({ color, label, tabLeft = '0%', className, style }: FolderProps) {
  return (
    <div className={cn('relative rounded-folder', className)} style={{ background: color, ...style }}>
      <div
        className="absolute -top-3 h-6 w-[30%] rounded-t-xl"
        style={{ left: tabLeft, background: color }}
      />
      {label && (
        <span className="relative block px-4 py-5 text-subhead font-semibold text-foreground">
          {label}
        </span>
      )}
    </div>
  )
}

function StackArt() {
  const rows = [
    { color: COLORS.orange, label: 'Обучение', tab: '0%' },
    { color: COLORS.lime, label: 'Опыт работы', tab: '26%' },
    { color: COLORS.blue, label: 'Навыки', tab: '46%' },
    { color: COLORS.purple, label: 'Проекты', tab: '70%' },
  ]
  return (
    <div className="flex w-full max-w-[270px] flex-col gap-1.5" aria-hidden>
      {rows.map((row, i) => (
        <Folder
          key={row.label}
          color={row.color}
          label={row.label}
          tabLeft={row.tab}
          className={cn(
            'h-[60px]',
            i > 0 && 'rounded-t-none',
            i < rows.length - 1 && 'rounded-b-none',
          )}
          style={{ zIndex: i }}
        />
      ))}
    </div>
  )
}

function VacanciesArt() {
  return (
    <div className="relative h-[300px] w-full max-w-[300px]" aria-hidden>
      <Folder
        color={COLORS.orange}
        label="Системный администратор"
        tabLeft="8%"
        className="absolute top-6 left-2 h-[150px] w-[270px] rotate-[14deg]"
      />
      <Folder
        color={COLORS.blue}
        label="Бэкенд-разработчик"
        tabLeft="6%"
        className="absolute top-[140px] left-1 h-[150px] w-[270px] -rotate-[14deg]"
      />
    </div>
  )
}

function NewProjectArt() {
  return (
    <div className="relative h-[300px] w-full max-w-[330px]" aria-hidden>
      <Folder
        color={COLORS.purple}
        label="Системный администратор"
        tabLeft="0%"
        className="absolute top-[120px] left-0 h-[150px] w-[270px]"
      />
      <span className="absolute top-[56px] left-[170px] text-5xl font-light text-ink">+</span>
      <Folder
        color={COLORS.lime}
        label={
          <>
            Новый
            <br />
            проект
          </>
        }
        tabLeft="0%"
        className="absolute top-6 right-0 h-[80px] w-[125px] -rotate-[14deg]"
      />
    </div>
  )
}
