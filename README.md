# swiftcn

SwiftUI-style components for [shadcn/ui](https://ui.shadcn.com). swiftcn is a shadcn registry of
[Base UI](https://base-ui.com) components that look and feel like a native Mac app on macOS 26:
Liquid Glass buttons, menus with an accent highlight and a checkmark column, pop-up buttons whose
menu opens over themselves, sheets, alerts, help tags and grouped settings forms.

Install the components you need with the shadcn CLI and they become your own code, as with any
shadcn component.

![The swiftcn showcase in light mode](docs/showcase-light.png)

**Showcase:** https://fabian-kleine.github.io/swiftcn

## Install

You need a React project with shadcn/ui and Tailwind CSS 4 (`npx shadcn@latest init`).

1. Add the registry to your `components.json`:

   ```bash
   npx shadcn@latest registry add @swiftcn=https://fabian-kleine.github.io/swiftcn/r/{name}.json
   ```

2. Add the theme, then the components you want. Each component brings the theme, `cn` and any other
   swiftcn item it uses.

   ```bash
   npx shadcn@latest add @swiftcn/theme @swiftcn/button @swiftcn/menu @swiftcn/sheet
   ```

3. Use them:

   ```tsx
   import { Button } from "@/components/ui/button"

   <Button variant="prominent">Create</Button>
   ```

Dark mode follows the `.dark` class on `<html>`, as everywhere in shadcn. The accent is the `--tint`
variable: set it to change the accent colour app-wide, for example to the user's choice.

## Components

| Item | What it is | SwiftUI counterpart |
| --- | --- | --- |
| `button` | Glass, prominent, bordered, destructive and plain buttons; mini, small, regular and large; capsule, rounded or circle | `Button` with `.glass`, `.borderedProminent`, `.bordered`, `.plain`, `controlSize` |
| `glass` | A Liquid Glass, menu-material or solid surface | `.glassEffect(in:)` |
| `glass-tabs` | Choices on a glass capsule with a sliding accent thumb | Segmented `Picker`, OpenBoard's `GlassTabs` |
| `text-field` | Bezel and plain text fields, a search field, a text area | `TextField`, `.searchable`, `TextEditor` |
| `toggle` | The switch, in three sizes | `Toggle` with `.switch` |
| `checkbox` | Checkbox with an indeterminate state | `Toggle` with `.checkbox` |
| `radio-group` | Radio buttons | `Picker` with `.radioGroup` |
| `menu` | Pull-down menus: checkmarks, radio items, submenus, shortcuts | `Menu` |
| `context-menu` | Right-click menus in the same look | `.contextMenu` |
| `popup-button` | A pop-up button whose menu opens over itself | `Picker` with `.menu` |
| `popover` | A panel of menu material beside its button | `.popover` |
| `sheet` | A sheet that drops from the top of the window | `.sheet` |
| `alert` | A narrow alert with stacked full-width buttons | `.alert` |
| `tooltip` | Help tags after the pointer rests for 700 ms | `.help` |
| `kbd` | Key caps, and shortcuts shown per platform | `.keyboardShortcut` labels |
| `separator` | A hairline | `Divider` |
| `slider` | A thin accent track with a white knob | `Slider` |
| `progress` | A progress bar and the spinning wheel | `ProgressView` |
| `chip` | Property chips with a colour dot, and count badges | |
| `source-list` | Sidebar sections and rows with icons, badges and selection | `List` with `.sidebar` |
| `content-unavailable` | An empty state | `ContentUnavailableView` |
| `form-section` | Grouped settings rows | `Form` with `.grouped` |

Support items, installed automatically: `theme` (colours, text styles, glass and material
utilities, focus ring, native cursor rules), `cn` (shadcn's `cn` that knows the SwiftUI text
styles), `icons` (the few glyphs the controls draw) and `keys` (shortcut labels).

## The theme

- **Colours.** macOS semantic colours for light and dark (`label`, `secondary-label`, `separator`,
  `fill`, `window`, `content`, `control`, `field`) and the system palette (`system-red` …
  `system-gray`), plus shadcn's standard names so stock shadcn components fit in.
- **Text styles.** SwiftUI's macOS sizes as Tailwind utilities: `text-large-title` (26 px),
  `text-title` (22), `text-title2` (17), `text-title3` (15), `text-headline` (13 semibold),
  `text-body` (13), `text-callout` (12), `text-subheadline` (11), `text-footnote` (10).
- **Surfaces.** `glass` (Liquid Glass), `glass-interactive` (brightens on hover), `material` (menus
  and popovers), and the shadows `shadow-control`, `shadow-field`, `shadow-sheet`.
- **Native feel.** The arrow cursor on controls (only links get the hand), `chrome` for text that
  shouldn't be selectable, `focus-ring` for the accent focus ring that hugs the control, and the
  `ease-snappy` curve for transitions.
- **Shortcuts.** Write `Mod+Shift+K` once: Macs show ⇧⌘K and other systems Ctrl+Shift+K. `Mod`
  means the same as in TanStack Hotkeys.
- **Font.** The system font (SF Pro) on Apple devices, Inter elsewhere if you load it.

![The swiftcn showcase in dark mode](docs/showcase-dark.png)

## Develop

```bash
pnpm install
pnpm dev          # the showcase at http://localhost:3000
pnpm registry     # writes registry.json, app/swiftcn.css and public/r/*.json
pnpm build        # the registry plus the static site in out/
```

- Components live in `registry/swiftcn/ui/`, helpers in `registry/swiftcn/lib/`. Import between
  them through `@/registry/swiftcn/...`: the shadcn CLI rewrites those paths to the user's aliases.
- The theme has one source, `registry/swiftcn/theme/tokens.mjs`. `pnpm theme` writes it to
  `app/swiftcn.css` (used by the showcase) and to the `theme` item in `registry.json`.
- The list of items, with their dependencies, is `scripts/registry-items.mjs`.
- Pushing to `main` publishes the registry and the showcase to GitHub Pages
  (`.github/workflows/pages.yml`). Turn it on once in Settings > Pages > Source: GitHub Actions.

## License

[MIT](LICENSE)
