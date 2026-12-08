"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { cn } from "@/registry/swiftcn/lib/cn"

/**
 * A macOS sheet (`.sheet`): a panel that drops from the top of the window over a light
 * dimming, with its actions in a footer at the bottom right. The default action goes
 * last, as a `prominent` button.
 */
type WithClassName<T> = Omit<T, "className"> & { className?: string }

function Sheet(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger(props: WithClassName<DialogPrimitive.Trigger.Props>) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose(props: WithClassName<DialogPrimitive.Close.Props>) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetContent({ className, ...props }: WithClassName<DialogPrimitive.Popup.Props>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="sheet-backdrop"
        className="fixed inset-0 z-50 bg-black/10 transition-opacity duration-250 ease-smooth data-ending-style:opacity-0 data-starting-style:opacity-0 dark:bg-black/30"
      />
      <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex justify-center overflow-y-auto px-4 pt-[min(10vh,96px)] pb-8">
        <DialogPrimitive.Popup
          data-slot="sheet-content"
          className={cn(
            "chrome h-fit w-[520px] max-w-full rounded-sheet bg-content text-body text-label shadow-sheet outline-none",
            "transition-[translate,opacity,scale] duration-300 ease-smooth",
            "data-starting-style:-translate-y-4 data-starting-style:scale-[0.98] data-starting-style:opacity-0",
            "data-ending-style:-translate-y-2 data-ending-style:opacity-0 data-ending-style:duration-200",
            className,
          )}
          {...props}
        />
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-1 px-5 pt-5", className)} {...props} />
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-body" className={cn("px-5 py-4", className)} {...props} />
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("flex items-center justify-end gap-2 px-5 pb-5", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: WithClassName<DialogPrimitive.Title.Props>) {
  return <DialogPrimitive.Title data-slot="sheet-title" className={cn("text-title3 font-semibold", className)} {...props} />
}

function SheetDescription({ className, ...props }: WithClassName<DialogPrimitive.Description.Props>) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-callout text-secondary-label", className)}
      {...props}
    />
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription }
