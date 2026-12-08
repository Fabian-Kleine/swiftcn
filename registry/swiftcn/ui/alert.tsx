"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"

import { cn } from "@/registry/swiftcn/lib/cn"

/**
 * A macOS alert (`.alert` / `.confirmationDialog`): a narrow centred panel with an
 * optional icon, a bold title, a short message, and full-width buttons stacked with the
 * default action on top, as in macOS 26.
 */
type WithClassName<T> = Omit<T, "className"> & { className?: string }

function Alert(props: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert" {...props} />
}

function AlertTrigger(props: WithClassName<AlertDialogPrimitive.Trigger.Props>) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-trigger" {...props} />
}

function AlertClose(props: WithClassName<AlertDialogPrimitive.Close.Props>) {
  return <AlertDialogPrimitive.Close data-slot="alert-close" {...props} />
}

function AlertContent({ className, ...props }: WithClassName<AlertDialogPrimitive.Popup.Props>) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Backdrop
        data-slot="alert-backdrop"
        className="fixed inset-0 z-50 bg-black/10 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:bg-black/30"
      />
      <AlertDialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <AlertDialogPrimitive.Popup
          data-slot="alert-content"
          className={cn(
            "material chrome flex w-[260px] flex-col items-center gap-3 rounded-sheet p-4 text-center text-label outline-none",
            "transition-[opacity,scale] duration-200 ease-snappy",
            "data-starting-style:scale-105 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            className,
          )}
          {...props}
        />
      </AlertDialogPrimitive.Viewport>
    </AlertDialogPrimitive.Portal>
  )
}

function AlertIcon({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-icon" className={cn("flex size-16 items-center justify-center [&_svg]:size-14", className)} {...props} />
}

function AlertTitle({ className, ...props }: WithClassName<AlertDialogPrimitive.Title.Props>) {
  return <AlertDialogPrimitive.Title data-slot="alert-title" className={cn("text-headline", className)} {...props} />
}

function AlertDescription({ className, ...props }: WithClassName<AlertDialogPrimitive.Description.Props>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-description"
      className={cn("-mt-1 text-subheadline text-label", className)}
      {...props}
    />
  )
}

/** The buttons, stacked full width: put the default action first. */
function AlertActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-actions"
      className={cn("mt-1 flex w-full flex-col gap-2 [&>*]:w-full", className)}
      {...props}
    />
  )
}

export { Alert, AlertTrigger, AlertClose, AlertContent, AlertIcon, AlertTitle, AlertDescription, AlertActions }
