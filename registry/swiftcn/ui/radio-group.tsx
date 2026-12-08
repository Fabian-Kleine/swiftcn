"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/registry/swiftcn/lib/cn"

/** Radio buttons, like `Picker` with `.pickerStyle(.radioGroup)`. */
function RadioGroup({
  className,
  ...props
}: Omit<RadioGroupPrimitive.Props, "className"> & { className?: string }) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("grid gap-1.5", className)} {...props} />
}

function RadioGroupItem({
  className,
  ...props
}: Omit<RadioPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "chrome inline-flex size-3.5 shrink-0 items-center justify-center rounded-full bg-control shadow-control outline-none",
        "transition-colors duration-100 data-checked:bg-tint data-checked:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)]",
        "focus-visible:focus-ring data-disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator data-slot="radio-group-indicator" className="size-1.5 rounded-full bg-white" />
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
