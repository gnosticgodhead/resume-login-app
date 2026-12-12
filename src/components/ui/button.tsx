import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"
import { Spinner } from "@/components/ui/spinner"

/*
 * Кнопки по DESIGN.md: активна / неактивна / загрузка.
 * variant: primary (основная), ink (Apple, Google), outline, ghost, link.
 * size: control — 50 px на всю ширину, как в макетах.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 border border-transparent bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-px disabled:pointer-events-none aria-busy:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-disabled disabled:text-primary-foreground",
        ink: "bg-ink text-primary-foreground hover:bg-ink/90 disabled:bg-disabled",
        outline:
          "border-2 border-input bg-surface text-foreground hover:bg-cell disabled:text-placeholder",
        destructive:
          "border-2 border-input bg-surface text-destructive hover:bg-destructive/5",
        ghost: "hover:bg-cell",
        link: "h-auto px-0 text-primary underline-offset-2 hover:underline",
      },
      size: {
        control: "h-control w-full rounded-button px-4 text-button",
        default: "h-9 rounded-button px-3 text-subhead font-semibold",
        sm: "h-8 rounded-md px-2.5 text-caption font-semibold",
        icon: "size-11 rounded-full",
        inline: "h-auto p-0 text-subhead font-semibold",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "control",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Состояние загрузки: вместо текста спиннер, нажатия игнорируются. */
    loading?: boolean
  }

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      aria-busy={loading || undefined}
      onClick={loading ? (e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault() : onClick}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {loading ? <Spinner className="size-5" aria-label="Загрузка" /> : children}
    </Comp>
  )
}

export { Button, buttonVariants }
