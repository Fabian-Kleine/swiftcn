"use client"

import * as React from "react"
import {
  ArchiveIcon,
  BellIcon,
  CalendarBlankIcon,
  CopyIcon,
  DotsThreeIcon,
  FolderIcon,
  GearIcon,
  HouseIcon,
  KanbanIcon,
  ListBulletsIcon,
  PaintBrushIcon,
  PencilSimpleIcon,
  PlusIcon,
  ShareIcon,
  SlidersIcon,
  SquaresFourIcon,
  StarIcon,
  TagIcon,
  TrashIcon,
  TrayIcon,
  WarningIcon,
} from "@phosphor-icons/react"

import { cn } from "@/registry/swiftcn/lib/cn"
import {
  Alert,
  AlertActions,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  AlertTrigger,
} from "@/registry/swiftcn/ui/alert"
import { Button } from "@/registry/swiftcn/ui/button"
import { Checkbox } from "@/registry/swiftcn/ui/checkbox"
import { Badge, Chip } from "@/registry/swiftcn/ui/chip"
import { ContentUnavailable } from "@/registry/swiftcn/ui/content-unavailable"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/swiftcn/ui/context-menu"
import { FormRow, FormSection } from "@/registry/swiftcn/ui/form-section"
import { Glass } from "@/registry/swiftcn/ui/glass"
import { GlassTabs, GlassTabsList, GlassTabsPanel, GlassTabsTrigger } from "@/registry/swiftcn/ui/glass-tabs"
import { Kbd, Shortcut } from "@/registry/swiftcn/ui/kbd"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  MenuGroup,
} from "@/registry/swiftcn/ui/menu"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/registry/swiftcn/ui/popover"
import {
  PopupButton,
  PopupButtonContent,
  PopupButtonItem,
  PopupButtonSeparator,
  PopupButtonTrigger,
  PopupButtonValue,
} from "@/registry/swiftcn/ui/popup-button"
import { ProgressBar, Spinner } from "@/registry/swiftcn/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/registry/swiftcn/ui/radio-group"
import { Separator } from "@/registry/swiftcn/ui/separator"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/swiftcn/ui/sheet"
import { Slider } from "@/registry/swiftcn/ui/slider"
import { SourceList, SourceListItem, SourceListSection } from "@/registry/swiftcn/ui/source-list"
import { SearchField, TextArea, TextField } from "@/registry/swiftcn/ui/text-field"
import { Toggle } from "@/registry/swiftcn/ui/toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/swiftcn/ui/tooltip"

const ACCENTS = [
  { name: "Blue", light: "#007aff", dark: "#0a84ff" },
  { name: "Purple", light: "#af52de", dark: "#bf5af2" },
  { name: "Pink", light: "#ff2d55", dark: "#ff375f" },
  { name: "Red", light: "#ff3b30", dark: "#ff453a" },
  { name: "Orange", light: "#ff9500", dark: "#ff9f0a" },
  { name: "Green", light: "#28cd41", dark: "#32d74b" },
  { name: "Graphite", light: "#8e8e93", dark: "#98989d" },
]

const SECTIONS = [
  { id: "buttons", title: "Buttons", icon: <SquaresFourIcon weight="fill" /> },
  { id: "controls", title: "Controls", icon: <SlidersIcon weight="fill" /> },
  { id: "menus", title: "Menus", icon: <ListBulletsIcon weight="fill" /> },
  { id: "overlays", title: "Sheets and popovers", icon: <TrayIcon weight="fill" /> },
  { id: "settings", title: "Grouped form", icon: <GearIcon weight="fill" /> },
  { id: "content", title: "Chips and progress", icon: <TagIcon weight="fill" /> },
  { id: "empty", title: "Empty state", icon: <FolderIcon weight="fill" /> },
  { id: "install", title: "Install", icon: <PlusIcon weight="bold" /> },
]

const REGISTRY_URL = "https://fabian-kleine.github.io/swiftcn/r/{name}.json"

export function Showcase() {
  // Follows the system appearance (or ?appearance=dark) until someone picks one.
  const systemDark = React.useSyncExternalStore(subscribeToAppearance, prefersDark, () => false)
  const [choice, setChoice] = React.useState<boolean | null>(null)
  const dark = choice ?? systemDark
  const setDark = setChoice
  const [accent, setAccent] = React.useState(ACCENTS[0])
  const [active, setActive] = React.useState("buttons")

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.style.setProperty("--tint", dark ? accent.dark : accent.light)
  }, [dark, accent])

  return (
    <TooltipProvider>
      <div className="relative min-h-dvh overflow-hidden p-4 sm:p-8">
        <Backdrop />
        <Glass
          material="thick"
          shape="window"
          className="relative mx-auto flex h-[calc(100dvh-4rem)] max-w-[1180px] overflow-hidden"
        >
          <aside className="hidden w-60 shrink-0 flex-col md:flex">
            <div className="flex h-[52px] items-center gap-2 px-4">
              <TrafficLights />
            </div>
            <SourceList focused className="flex-1 overflow-y-auto pt-0">
              <SourceListSection title="swiftcn">
                {SECTIONS.map((section) => (
                  <SourceListItem
                    key={section.id}
                    icon={section.icon}
                    selected={active === section.id}
                    onClick={() => {
                      setActive(section.id)
                      document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }}
                  >
                    {section.title}
                  </SourceListItem>
                ))}
              </SourceListSection>
              <SourceListSection title="Projects">
                <SourceListItem icon={<KanbanIcon weight="fill" />} badge={12}>
                  OpenBoard
                </SourceListItem>
                <SourceListItem icon={<HouseIcon weight="fill" />} badge={3}>
                  Home
                </SourceListItem>
                <SourceListItem icon={<StarIcon weight="fill" />}>Favourites</SourceListItem>
              </SourceListSection>
            </SourceList>
          </aside>

          <main className="m-2 ml-0 flex min-w-0 flex-1 flex-col overflow-hidden rounded-[12px] bg-content shadow-control max-md:ml-2">
            <header className="chrome flex h-[52px] shrink-0 items-center gap-3 border-b border-separator px-4">
              <div className="min-w-0 flex-1">
                <h1 className="text-headline">swiftcn</h1>
                <p className="truncate text-subheadline text-secondary-label">SwiftUI on macOS 26, for shadcn/ui</p>
              </div>
              <div className="hidden items-center gap-1.5 sm:flex" role="radiogroup" aria-label="Accent colour">
                {ACCENTS.map((item) => (
                  <Tooltip key={item.name}>
                    <TooltipTrigger
                      render={
                        <button
                          type="button"
                          role="radio"
                          aria-checked={item.name === accent.name}
                          aria-label={item.name}
                          onClick={() => setAccent(item)}
                          className={cn(
                            "size-3.5 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)] outline-none focus-visible:focus-ring",
                            item.name === accent.name && "ring-2 ring-tint/40 ring-offset-1 ring-offset-content",
                          )}
                          style={{ backgroundColor: dark ? item.dark : item.light }}
                        />
                      }
                    />
                    <TooltipContent>{item.name}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
              <GlassTabs value={dark ? "dark" : "light"} onValueChange={(value) => setDark(value === "dark")}>
                <GlassTabsList aria-label="Appearance">
                  <GlassTabsTrigger value="light">Light</GlassTabsTrigger>
                  <GlassTabsTrigger value="dark">Dark</GlassTabsTrigger>
                </GlassTabsList>
              </GlassTabs>
            </header>

            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-8">
                <Intro />
                <ButtonsSection />
                <ControlsSection />
                <MenusSection />
                <OverlaysSection />
                <SettingsSection />
                <ContentSection />
                <EmptySection />
                <InstallSection />
              </div>
            </div>
          </main>
        </Glass>
      </div>
    </TooltipProvider>
  )
}

const darkQuery = "(prefers-color-scheme: dark)"

function subscribeToAppearance(onChange: () => void) {
  const media = window.matchMedia(darkQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function prefersDark() {
  const asked = new URLSearchParams(window.location.search).get("appearance")
  return asked ? asked === "dark" : window.matchMedia(darkQuery).matches
}

function Backdrop() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10"
      style={{
        background:
          "radial-gradient(60% 70% at 15% 20%, color-mix(in srgb, var(--tint) 55%, transparent), transparent 70%), radial-gradient(50% 60% at 85% 15%, color-mix(in srgb, var(--system-orange) 45%, transparent), transparent 70%), radial-gradient(60% 70% at 70% 90%, color-mix(in srgb, var(--system-teal) 45%, transparent), transparent 70%), var(--window)",
      }}
    />
  )
}

function TrafficLights() {
  return (
    <div className="flex gap-2" aria-hidden>
      <span className="size-3 rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)]" />
      <span className="size-3 rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)]" />
      <span className="size-3 rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)]" />
    </div>
  )
}

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-4">
      <div>
        <h2 className="text-title3 font-semibold">{title}</h2>
        <p className="text-callout text-secondary-label">{description}</p>
      </div>
      {children}
    </section>
  )
}

function Stage({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative flex flex-wrap items-center gap-3 overflow-hidden rounded-card p-5 shadow-[inset_0_0_0_0.5px_var(--separator)]",
        className,
      )}
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--tint) 14%, var(--window)), color-mix(in srgb, var(--system-orange) 10%, var(--window)))",
      }}
    >
      {children}
    </div>
  )
}

function Intro() {
  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-large-title font-bold">SwiftUI-style components for shadcn/ui</h1>
      <p className="max-w-xl text-body text-secondary-label">
        Base UI components with the look and feel of a native Mac app: Liquid Glass buttons, menus that open over
        their pop-up button, sheets, help tags and grouped forms. Install them one at a time with the shadcn CLI,
        then edit them like any other shadcn component.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="prominent" onClick={() => document.getElementById("install")?.scrollIntoView({ behavior: "smooth" })}>
          Install
        </Button>
        <Button render={<a href="https://github.com/Fabian-Kleine/swiftcn" />} nativeButton={false}>
          GitHub
        </Button>
      </div>
    </div>
  )
}

function ButtonsSection() {
  return (
    <Section
      id="buttons"
      title="Buttons"
      description="Glass capsules like .buttonStyle(.glass), the accent default action, the classic push button and borderless buttons, in each control size."
    >
      <Stage>
        <Button>Glass</Button>
        <Button variant="prominent">Prominent</Button>
        <Button variant="bordered">Bordered</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="plain">Plain</Button>
        <Button disabled>Disabled</Button>
      </Stage>
      <Stage>
        <Button size="mini">Mini</Button>
        <Button size="small">Small</Button>
        <Button size="regular">Regular</Button>
        <Button size="large">Large</Button>
        <Separator orientation="vertical" className="mx-1 h-6 self-center" />
        <Tooltip>
          <TooltipTrigger render={<Button shape="circle" size="small" aria-label="Add" />}>
            <PlusIcon weight="bold" />
          </TooltipTrigger>
          <TooltipContent>New Work Item</TooltipContent>
        </Tooltip>
        <Button shape="circle" aria-label="Share">
          <ShareIcon />
        </Button>
        <Button shape="circle" size="large" aria-label="Paint">
          <PaintBrushIcon />
        </Button>
        <Button>
          <PlusIcon weight="bold" /> New Item
        </Button>
      </Stage>
      <Stage>
        <GlassTabs defaultValue="details" className="w-full">
          <GlassTabsList className="w-56">
            <GlassTabsTrigger value="details">Details</GlassTabsTrigger>
            <GlassTabsTrigger value="history">History</GlassTabsTrigger>
          </GlassTabsList>
          <GlassTabsPanel value="details" className="text-callout text-secondary-label">
            Glass tabs: the accent thumb slides between choices, as in OpenBoard&apos;s task panel.
          </GlassTabsPanel>
          <GlassTabsPanel value="history" className="text-callout text-secondary-label">
            Every change, one entry per change.
          </GlassTabsPanel>
        </GlassTabs>
      </Stage>
    </Section>
  )
}

const FRUITS = [
  { label: "Kanban", value: "kanban" },
  { label: "List", value: "list" },
  { label: "Timeline", value: "timeline" },
]

function ControlsSection() {
  const [volume, setVolume] = React.useState(40)
  return (
    <Section
      id="controls"
      title="Controls"
      description="Switches, checkboxes, radio buttons, a slider, text fields and a pop-up button whose menu opens over itself."
    >
      <Stage className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2">
            <Toggle defaultChecked /> Show card IDs
          </label>
          <label className="flex items-center gap-2">
            <Toggle size="small" /> Small toggle
          </label>
          <label className="flex items-center gap-2">
            <Toggle size="mini" defaultChecked /> Mini toggle
          </label>
          <label className="flex items-center gap-2">
            <Checkbox defaultChecked /> Hide done items
          </label>
          <label className="flex items-center gap-2">
            <Checkbox indeterminate /> Some labels
          </label>
          <RadioGroup defaultValue="comfortable">
            <label className="flex items-center gap-2">
              <RadioGroupItem value="compact" /> Compact
            </label>
            <label className="flex items-center gap-2">
              <RadioGroupItem value="comfortable" /> Comfortable
            </label>
          </RadioGroup>
        </div>
        <div className="flex flex-col gap-3">
          <TextField placeholder="Title" defaultValue="Fix the footer links" />
          <SearchField placeholder="Search" />
          <TextArea placeholder="Notes" rows={3} />
          <div className="flex items-center gap-3">
            <span className="text-callout text-secondary-label">View</span>
            <PopupButton items={FRUITS} defaultValue="kanban">
              <PopupButtonTrigger>
                <PopupButtonValue />
              </PopupButtonTrigger>
              <PopupButtonContent>
                <PopupButtonItem value="kanban">Kanban</PopupButtonItem>
                <PopupButtonItem value="list">List</PopupButtonItem>
                <PopupButtonSeparator />
                <PopupButtonItem value="timeline">Timeline</PopupButtonItem>
              </PopupButtonContent>
            </PopupButton>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-16 text-callout text-secondary-label">Intensity</span>
            <Slider value={volume} onValueChange={(value) => setVolume(value as number)} />
            <span className="w-8 text-right text-callout text-secondary-label tabular-nums">{volume}</span>
          </div>
        </div>
      </Stage>
    </Section>
  )
}

function MenusSection() {
  const [showIds, setShowIds] = React.useState(true)
  const [density, setDensity] = React.useState("comfortable")
  return (
    <Section
      id="menus"
      title="Menus"
      description="Pull-down and context menus share one look: accent highlight, checkmark column, submenus and shortcuts shown per platform."
    >
      <Stage>
        <Menu>
          <MenuTrigger render={<Button />}>Display</MenuTrigger>
          <MenuContent>
            <MenuGroup>
              <MenuLabel>Cards</MenuLabel>
              <MenuCheckboxItem checked={showIds} onCheckedChange={setShowIds}>
                Show IDs
              </MenuCheckboxItem>
              <MenuCheckboxItem defaultChecked>Show labels</MenuCheckboxItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuRadioGroup value={density} onValueChange={setDensity}>
              <MenuRadioItem value="compact">Compact</MenuRadioItem>
              <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        <Menu>
          <MenuTrigger render={<Button shape="circle" aria-label="More" />}>
            <DotsThreeIcon weight="bold" />
          </MenuTrigger>
          <MenuContent>
            <MenuItem>
              <PencilSimpleIcon /> Rename
              <MenuShortcut keys="Mod+Shift+R" />
            </MenuItem>
            <MenuItem>
              <CopyIcon /> Duplicate
              <MenuShortcut keys="Mod+D" />
            </MenuItem>
            <MenuSub>
              <MenuSubTrigger>
                <CalendarBlankIcon /> Due Date
              </MenuSubTrigger>
              <MenuSubContent>
                <MenuItem>Today</MenuItem>
                <MenuItem>Tomorrow</MenuItem>
                <MenuItem>Next Week</MenuItem>
                <MenuSeparator />
                <MenuItem>No Due Date</MenuItem>
              </MenuSubContent>
            </MenuSub>
            <MenuSeparator />
            <MenuItem>
              <ArchiveIcon /> Archive
              <MenuShortcut keys="Mod+E" />
            </MenuItem>
            <MenuItem variant="destructive">
              <TrashIcon /> Delete
            </MenuItem>
          </MenuContent>
        </Menu>
        <ContextMenu>
          <ContextMenuTrigger className="chrome flex h-24 flex-1 basis-56 items-center justify-center rounded-card border border-dashed border-tertiary-label text-callout text-secondary-label">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              Open
              <ContextMenuShortcut keys="Mod+O" />
            </ContextMenuItem>
            <ContextMenuItem>
              Copy Link
              <ContextMenuShortcut keys="Mod+Shift+C" />
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Backlog</ContextMenuItem>
                <ContextMenuItem>In Progress</ContextMenuItem>
                <ContextMenuItem>Done</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Stage>
    </Section>
  )
}

function OverlaysSection() {
  return (
    <Section
      id="overlays"
      title="Sheets, alerts and popovers"
      description="A sheet that drops from the top of the window, a macOS 26 alert with stacked buttons, a popover of menu material, and help tags."
    >
      <Stage>
        <Sheet>
          <SheetTrigger render={<Button />}>New Work Item…</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>New Work Item</SheetTitle>
              <SheetDescription>It goes to the top of Backlog.</SheetDescription>
            </SheetHeader>
            <SheetBody className="flex flex-col gap-3">
              <TextField size="large" placeholder="Title" autoFocus />
              <TextArea placeholder="Notes (Markdown)" rows={4} />
              <div className="flex flex-wrap gap-1.5">
                <Chip dot="var(--system-red)">Bug</Chip>
                <Chip dot="var(--system-purple)">Design</Chip>
                <Chip>
                  <CalendarBlankIcon /> Dec 12
                </Chip>
              </div>
            </SheetBody>
            <SheetFooter>
              <SheetClose render={<Button />}>Cancel</SheetClose>
              <SheetClose render={<Button variant="prominent" />}>Create</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <Alert>
          <AlertTrigger render={<Button variant="destructive" />}>Delete Project…</AlertTrigger>
          <AlertContent>
            <AlertIcon>
              <WarningIcon weight="fill" className="text-system-yellow" />
            </AlertIcon>
            <AlertTitle>Delete “OpenBoard”?</AlertTitle>
            <AlertDescription>Its 48 work items and their history are deleted too. You can’t undo this.</AlertDescription>
            <AlertActions>
              <AlertClose render={<Button variant="prominent" className="bg-system-red" />}>Delete</AlertClose>
              <AlertClose render={<Button />}>Cancel</AlertClose>
            </AlertActions>
          </AlertContent>
        </Alert>

        <Popover>
          <PopoverTrigger render={<Button />}>
            <PaintBrushIcon /> Theme
          </PopoverTrigger>
          <PopoverContent className="flex flex-col gap-3">
            <div>
              <PopoverTitle>Project theme</PopoverTitle>
              <PopoverDescription>Up to three colours, blended over the window.</PopoverDescription>
            </div>
            <div className="flex gap-2">
              {["var(--system-indigo)", "var(--system-pink)", "var(--system-orange)", "var(--system-teal)"].map(
                (color) => (
                  <span
                    key={color}
                    className="size-7 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)]"
                    style={{ backgroundColor: color }}
                  />
                ),
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-callout text-secondary-label">Grain</span>
              <Slider defaultValue={30} />
            </div>
          </PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger render={<Button shape="circle" aria-label="Notifications" />}>
            <BellIcon />
          </TooltipTrigger>
          <TooltipContent>Notifications</TooltipContent>
        </Tooltip>
      </Stage>
    </Section>
  )
}

function SettingsSection() {
  return (
    <Section
      id="settings"
      title="Grouped form"
      description="Settings rows in rounded groups, like Form { Section {} }.formStyle(.grouped) in System Settings."
    >
      <div className="flex flex-col gap-5 rounded-card bg-window p-5">
        <FormSection title="Appearance">
          <FormRow label="Sidebar" description="Follow the system, or keep it light or dark.">
            <PopupButton
              items={[
                { label: "Automatic", value: "auto" },
                { label: "Light", value: "light" },
                { label: "Dark", value: "dark" },
              ]}
              defaultValue="auto"
            >
              <PopupButtonTrigger size="small">
                <PopupButtonValue />
              </PopupButtonTrigger>
              <PopupButtonContent>
                <PopupButtonItem value="auto">Automatic</PopupButtonItem>
                <PopupButtonItem value="light">Light</PopupButtonItem>
                <PopupButtonItem value="dark">Dark</PopupButtonItem>
              </PopupButtonContent>
            </PopupButton>
          </FormRow>
          <FormRow label="Glass cards">
            <Toggle size="small" defaultChecked />
          </FormRow>
          <FormRow label="Page frame">
            <div className="w-40">
              <Slider defaultValue={60} />
            </div>
          </FormRow>
        </FormSection>
        <FormSection title="Data" footer="A JSON copy of every project is kept each day for the last two weeks.">
          <FormRow label="Daily backup">
            <Toggle size="small" defaultChecked />
          </FormRow>
          <FormRow label="Export everything">
            <Button size="small">Export…</Button>
          </FormRow>
        </FormSection>
      </div>
    </Section>
  )
}

function ContentSection() {
  return (
    <Section
      id="content"
      title="Chips, keys and progress"
      description="Bordered property chips, badges, key caps, a progress bar and the spinning wheel."
    >
      <Stage className="flex-col items-stretch">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip dot="var(--system-red)">Bug</Chip>
          <Chip dot="var(--system-green)">Launch</Chip>
          <Chip>
            <CalendarBlankIcon /> Tomorrow
          </Chip>
          <Chip className="text-system-orange">WEB-12</Chip>
          <Badge>4</Badge>
          <Badge className="bg-tint text-tint-foreground">New</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Shortcut keys="Mod+K" caps />
          <Shortcut keys="Mod+Shift+N" caps />
          <Shortcut keys="Mod+Alt+F" />
          <Kbd>Esc</Kbd>
        </div>
        <div className="flex items-center gap-4">
          <ProgressBar value={64} className="max-w-64" />
          <ProgressBar value={null} className="max-w-40" />
          <Spinner />
          <Spinner className="size-6" />
        </div>
      </Stage>
    </Section>
  )
}

function EmptySection() {
  return (
    <Section id="empty" title="Empty state" description="ContentUnavailableView: a symbol, a title, a line of text and actions.">
      <Glass material="solid" className="overflow-hidden">
        <ContentUnavailable
          icon={<TrayIcon weight="regular" />}
          title="No Work Items"
          description="Items you add to this project show up here."
          actions={
            <Button variant="prominent" size="small">
              <PlusIcon weight="bold" /> New Item
            </Button>
          }
        />
      </Glass>
    </Section>
  )
}

function InstallSection() {
  return (
    <Section id="install" title="Install" description="In any project with shadcn/ui and Tailwind CSS 4.">
      <ol className="flex list-decimal flex-col gap-3 pl-5 text-body">
        <li>
          Add the registry to <code className="font-mono text-callout">components.json</code>:
          <Code>{`npx shadcn@latest registry add @swiftcn=${REGISTRY_URL}`}</Code>
        </li>
        <li>
          Add the theme, then the components you want:
          <Code>{`npx shadcn@latest add @swiftcn/theme @swiftcn/button @swiftcn/menu @swiftcn/sheet`}</Code>
        </li>
        <li>
          Use them:
          <Code>{`import { Button } from "@/components/ui/button"\n\n<Button variant="prominent">Create</Button>`}</Code>
        </li>
      </ol>
    </Section>
  )
}

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-1.5 overflow-x-auto rounded-field bg-fill p-3 font-mono text-callout whitespace-pre text-label select-text">
      {children}
    </pre>
  )
}
