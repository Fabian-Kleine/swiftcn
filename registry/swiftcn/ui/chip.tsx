import * as React from "react"

import { cn } from "@/registry/swiftcn/lib/cn"

/**
 * A small bordered pill for properties on cards: a label, a date, a priority. 20 px tall,
 * 11 px medium text, as in OpenBoard's `Chip`. Give `dot` a colour for a label chip.
 */
function Chip({
  className,
  dot,
  children,
  ...props
}: React.ComponentProps<"span"> & { dot?: string }) {
  return (
    <span
      data-slot="chip"
      className={cn(
        "chrome inline-flex h-5 items-center gap-1 rounded-chip bg-content/60 px-1.5 text-subheadline font-medium text-secondary-label shadow-[inset_0_0_0_1px_var(--separator)]",
        "[&_svg]:size-3",
        className,
      )}
      {...props}
    >
      {dot ? <span aria-hidden className="size-[7px] rounded-full" style={{ backgroundColor: dot }} /> : null}
      {children}
    </span>
  )
}

/** A count in a capsule, like a sidebar badge. */
function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "chrome inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-fill-secondary px-1.5 text-footnote font-semibold text-secondary-label tabular-nums",
        className,
      )}
      {...props}
    />
  )
}

export { Chip, Badge }
