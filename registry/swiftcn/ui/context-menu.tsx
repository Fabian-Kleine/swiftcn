"use client"

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"

import { CheckmarkIcon, ChevronRightIcon } from "@/registry/swiftcn/lib/icons"
import { cn } from "@/registry/swiftcn/lib/cn"
import { MenuShortcut, menuStyles } from "@/registry/swiftcn/ui/menu"

/** A right-click menu (`.contextMenu`), in the same look as `Menu`. */
type WithClassName<T> = Omit<T, "className"> & { className?: string }

function ContextMenu(props: ContextMenuPrimitive.Root.Props) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTrigger({ className, ...props }: WithClassName<ContextMenuPrimitive.Trigger.Props>) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" className={className} {...props} />
}

function ContextMenuContent({ className, ...props }: WithClassName<ContextMenuPrimitive.Popup.Props>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner className="z-50 outline-none">
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-content"
          className={cn(menuStyles.popup, className)}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: WithClassName<ContextMenuPrimitive.Item.Props> & { inset?: boolean; variant?: "default" | "destructive" }) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-variant={variant}
      className={cn(
        "group/item",
        menuStyles.item,
        inset && menuStyles.inset,
        variant === "destructive" && "text-system-red data-highlighted:bg-system-red",
        className,
      )}
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: WithClassName<ContextMenuPrimitive.CheckboxItem.Props>) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn("group/item", menuStyles.item, menuStyles.inset, className)}
      {...props}
    >
      <ContextMenuPrimitive.CheckboxItemIndicator className={menuStyles.indicator}>
        <CheckmarkIcon />
      </ContextMenuPrimitive.CheckboxItemIndicator>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroup(props: ContextMenuPrimitive.RadioGroup.Props) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />
}

function ContextMenuRadioItem({
  className,
  children,
  ...props
}: WithClassName<ContextMenuPrimitive.RadioItem.Props>) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn("group/item", menuStyles.item, menuStyles.inset, className)}
      {...props}
    >
      <ContextMenuPrimitive.RadioItemIndicator className={menuStyles.indicator}>
        <CheckmarkIcon />
      </ContextMenuPrimitive.RadioItemIndicator>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuLabel({ className, ...props }: WithClassName<ContextMenuPrimitive.GroupLabel.Props>) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      className={cn(menuStyles.label, className)}
      {...props}
    />
  )
}

function ContextMenuGroup(props: ContextMenuPrimitive.Group.Props) {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
}

function ContextMenuSeparator({ className, ...props }: WithClassName<ContextMenuPrimitive.Separator.Props>) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn(menuStyles.separator, className)}
      {...props}
    />
  )
}

function ContextMenuSub(props: ContextMenuPrimitive.SubmenuRoot.Props) {
  return <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: WithClassName<ContextMenuPrimitive.SubmenuTrigger.Props> & { inset?: boolean }) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      className={cn(
        "group/item",
        menuStyles.item,
        inset && menuStyles.inset,
        "data-popup-open:bg-selection data-highlighted:data-popup-open:bg-tint",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto text-secondary-label group-data-highlighted/item:text-tint-foreground" />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({ className, ...props }: WithClassName<ContextMenuPrimitive.Popup.Props>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner className="z-50 outline-none" side="right" align="start" alignOffset={-5}>
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-sub-content"
          className={cn(menuStyles.popup, className)}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

const ContextMenuShortcut = MenuShortcut

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuGroup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
}
