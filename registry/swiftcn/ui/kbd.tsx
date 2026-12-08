"use client"

import * as React from "react"

import { shortcutKeys, usePlatform } from "@/registry/swiftcn/lib/keys"
import { cn } from "@/registry/swiftcn/lib/cn"

/** One key cap. */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "chrome inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] bg-fill px-1 font-sans text-subheadline font-medium text-secondary-label shadow-[inset_0_-0.5px_0_rgb(0_0_0/0.12)]",
        className,
      )}
      {...props}
    />
  )
}

/**
 * A shortcut written once and shown per platform: `<Shortcut keys="Mod+Shift+K" />` is
 * ⇧⌘K on a Mac and Ctrl Shift K elsewhere. `caps` draws each key on a cap.
 */
function Shortcut({
  keys,
  caps = false,
  className,
  ...props
}: React.ComponentProps<"span"> & { keys: string; caps?: boolean }) {
  const platform = usePlatform()
  const parts = shortcutKeys(keys, platform)
  if (caps) {
    return (
      <span data-slot="shortcut" className={cn("inline-flex items-center gap-0.5", className)} {...props}>
        {parts.map((key, index) => (
          <Kbd key={`${key}-${index}`}>{key}</Kbd>
        ))}
      </span>
    )
  }
  return (
    <span
      data-slot="shortcut"
      className={cn("chrome text-body tracking-wider text-secondary-label", className)}
      {...props}
    >
      {platform === "apple" ? parts.join("") : parts.join("+")}
    </span>
  )
}

export { Kbd, Shortcut }
