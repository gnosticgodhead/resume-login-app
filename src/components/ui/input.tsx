import * as React from "react"
import { cn } from "@/lib/utils"

/*
 * Поле ввода по DESIGN.md: пустое / фокус / заполненное / ошибка.
 * Ошибка включается через aria-invalid.
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-control w-full min-w-0 rounded-field border-2 border-input bg-surface px-3.5 text-body text-foreground caret-primary transition-colors outline-none placeholder:text-placeholder focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
