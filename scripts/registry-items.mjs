// Describes every item; `pnpm registry` writes registry.json from it (keeping the theme's
// generated cssVars and css), then the theme script and `shadcn build` run.
const base = ["@swiftcn/theme", "@swiftcn/cn"]
const ui = (name, title, description, { deps = [], registry = [], files } = {}) => ({
  name,
  type: "registry:ui",
  title,
  description,
  dependencies: deps,
  registryDependencies: [...base, ...registry],
  files: (files ?? [name]).map((file) => ({ path: `registry/swiftcn/ui/${file}.tsx`, type: "registry:ui" })),
})
const baseUI = "@base-ui/react"
const cva = "class-variance-authority"

export const items = [
  {
    name: "theme",
    type: "registry:theme",
    title: "swiftcn theme",
    description:
      "macOS 26 colours (light and dark), SwiftUI text styles, Liquid Glass and menu materials, the focus ring and native cursor rules.",
    dependencies: [],
    registryDependencies: [],
    files: [],
  },
  {
    name: "cn",
    type: "registry:lib",
    title: "cn",
    description: "shadcn's cn, taught the SwiftUI text styles so tailwind-merge keeps text-callout next to text-label.",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [],
    files: [{ path: "registry/swiftcn/lib/cn.ts", type: "registry:lib" }],
  },
  {
    name: "icons",
    type: "registry:lib",
    title: "Glyphs",
    description: "The few SF Symbol-like glyphs the controls draw: checkmark, chevrons, xmark, minus, magnifying glass.",
    dependencies: [],
    registryDependencies: [],
    files: [{ path: "registry/swiftcn/lib/icons.tsx", type: "registry:lib" }],
  },
  {
    name: "keys",
    type: "registry:lib",
    title: "Shortcut labels",
    description: "Formats shortcuts like Mod+Shift+K as ⇧⌘K on Apple devices and Ctrl+Shift+K elsewhere.",
    dependencies: [],
    registryDependencies: [],
    files: [{ path: "registry/swiftcn/lib/keys.ts", type: "registry:lib" }],
  },
  ui("button", "Button", "Glass, prominent, bordered, destructive and plain buttons in four control sizes.", { deps: [baseUI, cva] }),
  ui("glass", "Glass", "A Liquid Glass, material or solid surface, like .glassEffect(in:).", { deps: [cva] }),
  ui("glass-tabs", "Glass Tabs", "Choices on a glass capsule with a sliding accent thumb; a segmented control or tabs.", { deps: [baseUI] }),
  ui("text-field", "Text Field", "Bezel and plain text fields, a search field and a multi-line text area.", { deps: [baseUI, cva], registry: ["@swiftcn/icons"] }),
  ui("toggle", "Toggle", "The macOS switch, in mini, small and regular sizes.", { deps: [baseUI, cva] }),
  ui("checkbox", "Checkbox", "The macOS checkbox, with an indeterminate state.", { deps: [baseUI], registry: ["@swiftcn/icons"] }),
  ui("radio-group", "Radio Group", "Radio buttons, like Picker with .pickerStyle(.radioGroup).", { deps: [baseUI] }),
  ui("menu", "Menu", "Pull-down menus with checkmarks, radio items, submenus and shortcuts.", { deps: [baseUI], registry: ["@swiftcn/icons", "@swiftcn/keys"] }),
  ui("context-menu", "Context Menu", "Right-click menus in the same look as Menu.", { deps: [baseUI], registry: ["@swiftcn/icons", "@swiftcn/menu"] }),
  ui("popup-button", "Pop-up Button", "A pop-up button whose menu opens over itself, with the chosen item where the button's text was.", { deps: [baseUI, cva], registry: ["@swiftcn/icons", "@swiftcn/button", "@swiftcn/menu"] }),
  ui("popover", "Popover", "A panel of menu material beside its button.", { deps: [baseUI] }),
  ui("sheet", "Sheet", "A sheet that drops from the top of the window, with a footer for its actions.", { deps: [baseUI] }),
  ui("alert", "Alert", "A narrow centred alert with stacked full-width buttons, as in macOS 26.", { deps: [baseUI] }),
  ui("tooltip", "Tooltip", "macOS help tags, after the pointer rests for 700 ms.", { deps: [baseUI] }),
  ui("kbd", "Kbd and Shortcut", "Key caps, and shortcuts shown per platform.", { registry: ["@swiftcn/keys"] }),
  ui("separator", "Separator", "A hairline, like Divider().", { deps: [baseUI] }),
  ui("slider", "Slider", "A thin accent track with a white knob.", { deps: [baseUI] }),
  ui("progress", "Progress", "A progress bar (determinate or indeterminate) and the 8-spoke spinner.", { deps: [baseUI] }),
  ui("chip", "Chip and Badge", "Bordered property pills with an optional colour dot, and count badges."),
  ui("source-list", "Source List", "Sidebar sections and rows with icons, badges and selection."),
  ui("content-unavailable", "Content Unavailable", "An empty state, like ContentUnavailableView."),
  ui("form-section", "Form Section", "Grouped settings rows, like Form { Section {} }.formStyle(.grouped)."),
]
