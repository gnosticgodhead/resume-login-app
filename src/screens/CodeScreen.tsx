import { REGEXP_ONLY_DIGITS, OTPInputContext } from 'input-otp'
import { useContext, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { BackButton, FieldError, Screen, ScreenTitle } from '@/components/layout'
import { InputOTP, InputOTPGroup } from '@/components/ui/input-otp'
import { Spinner } from '@/components/ui/spinner'
import {
  CODE_LENGTH,
  MAX_ATTEMPTS,
  formatTimer,
  getCodeState,
  secondsUntilResend,
  sendNewCode,
  verifyCode,
  wait,
} from '@/lib/auth'
import { useMounted } from '@/lib/useMounted'
import { cn } from '@/lib/utils'

type Props = {
  email: string
  onBack: () => void
  onVerified: () => void
}

export function CodeScreen({ email, onBack, onVerified }: Props) {
  const [codeState, setCodeState] = useState(() => getCodeState(email))
  const [value, setValue] = useState('')
  const [checking, setChecking] = useState(false)
  const [wrong, setWrong] = useState(false)
  const [resending, setResending] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const inputRef = useRef<HTMLInputElement>(null)
  const isMounted = useMounted()

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [])

  const locked = codeState.attempts >= MAX_ATTEMPTS
  const secondsLeft = secondsUntilResend(codeState, now)
  const canResend = locked || secondsLeft === 0
  const showError = wrong || locked

  const focusInput = () => requestAnimationFrame(() => inputRef.current?.focus())

  const check = async (code: string) => {
    setChecking(true)
    const result = await verifyCode(email, code)
    if (!isMounted()) return
    if (result.ok) {
      onVerified()
      return
    }
    setCodeState(result.state)
    setValue('')
    setWrong(true)
    setChecking(false)
    focusInput()
  }

  const resend = async () => {
    if (resending) return
    setResending(true)
    await wait(600)
    if (!isMounted()) return
    setCodeState(sendNewCode(email))
    setNow(Date.now())
    setValue('')
    setWrong(false)
    setResending(false)
    toast('Отправили новый код')
    focusInput()
  }

  return (
    <Screen>
      <div>
        <BackButton onClick={onBack} />
      </div>
      <ScreenTitle
        title="Код из письма"
        subtitle={
          <>
            Отправили код на <span className="break-all text-foreground">{email}</span>
          </>
        }
      />

      <div className="mt-6 space-y-2">
        <div className="relative">
          <InputOTP
            ref={inputRef}
            maxLength={CODE_LENGTH}
            pattern={REGEXP_ONLY_DIGITS}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            value={value}
            onChange={(next) => {
              setValue(next)
              if (next) setWrong(false)
            }}
            onComplete={check}
            disabled={checking || locked || resending}
            aria-label="Код из письма"
            aria-invalid={showError || undefined}
            aria-describedby={showError ? 'code-error' : undefined}
            containerClassName={cn('w-full', checking && 'has-disabled:opacity-60')}
          >
            <InputOTPGroup className="w-full gap-0.5 rounded-none">
              {Array.from({ length: CODE_LENGTH }, (_, i) => (
                <CodeSlot key={i} index={i} error={showError} />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {checking && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Spinner className="size-6 text-primary" aria-label="Проверяем код" />
            </div>
          )}
        </div>

        {locked ? (
          <FieldError id="code-error">Слишком много попыток. Отправьте новый код</FieldError>
        ) : (
          wrong && <FieldError id="code-error">Неверный код</FieldError>
        )}

        <div className="text-caption">
          {resending ? (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Spinner className="size-3.5" /> Отправляем код…
            </span>
          ) : canResend ? (
            <button
              type="button"
              onClick={resend}
              className="text-subhead font-semibold text-primary underline-offset-2 hover:underline"
            >
              Отправить код ещё раз
            </button>
          ) : (
            <span className="text-muted-foreground" aria-live="off">
              Отправить код ещё раз через {formatTimer(secondsLeft)}
            </span>
          )}
        </div>

        <p className="pt-2 text-caption text-muted-foreground">
          Не пришло письмо? Проверьте папку «Спам» или{' '}
          <button type="button" onClick={onBack} className="text-primary underline-offset-2 hover:underline">
            измените почту
          </button>
        </p>
      </div>
    </Screen>
  )
}

function CodeSlot({ index, error }: { index: number; error: boolean }) {
  const context = useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = context.slots[index]

  return (
    <div
      className={cn(
        'relative flex aspect-square flex-1 items-center justify-center rounded-cell border-2 text-code transition-colors',
        char ? 'border-cell-border bg-surface' : 'border-transparent bg-cell',
        isActive && 'border-primary bg-surface',
        error && 'border-destructive bg-error-surface',
      )}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-6 w-px animate-caret-blink bg-primary duration-1000" />
        </div>
      )}
    </div>
  )
}
