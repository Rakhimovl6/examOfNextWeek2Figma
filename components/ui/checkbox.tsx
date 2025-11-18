import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
<CheckboxPrimitive.Root
  className={cn(
    "peer border-input dark:bg-input/30  data-[state=checked]:bg-orange-400  data-[state=checked]:text-white  data-[state=checked]:border-green-500focus-visible:border-ring focus-visible:ring-ring/50  aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40  aria-invalid:border-destructive size-6 shrink-0 rounded-lg   border shadow-xs transition-shadow outline-none  focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",className
  )}
  {...props}
>

      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-4.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
