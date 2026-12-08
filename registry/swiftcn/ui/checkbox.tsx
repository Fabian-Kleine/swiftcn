"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { CheckmarkIcon, MinusIcon } from "@/registry/swiftcn/lib/icons"
import { cn } from "@/registry/swiftcn/lib/cn"

/** A macOS checkbox: a small rounded square that fills with the accent when checked. */
function Checkbox({
  className,
  ...props
}: Omit<CheckboxPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "chrome peer inline-flex size-3.5 shrink-0 items-center justify-center rounded-[3.5px] bg-control shadow-control outline-none",
        "transition-colors duration-100 data-checked:bg-tint data-indeterminate:bg-tint",
        "data-checked:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)] data-indeterminate:shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)]",
        "focus-visible:focus-ring data-disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="group/indicator flex text-[10px] text-tint-foreground data-unchecked:hidden"
        keepMounted
      >
        <CheckmarkIcon className="group-data-indeterminate/indicator:hidden" />
        <MinusIcon className="hidden group-data-indeterminate/indicator:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
