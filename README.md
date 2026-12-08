# swiftcn

SwiftUI-style components for [shadcn/ui](https://ui.shadcn.com). swiftcn is a shadcn registry of
[Base UI](https://base-ui.com) components that look and feel like a native Mac app on macOS 26:
Liquid Glass buttons, menus with an accent highlight and a checkmark column, pop-up buttons whose
menu opens over themselves, sheets, alerts, help tags and grouped settings forms.

Install the components you need with the shadcn CLI and they become your own code, as with any
shadcn component.

![The swiftcn showcase in light mode](docs/showcase-light.png)

**Showcase:** https://swiftcn.vercel.app

## Install

You need a React project with shadcn/ui and Tailwind CSS 4 (`npx shadcn@latest init`).

1. Add the registry to your `components.json`:

   ```bash
   npx shadcn@latest registry add @swiftcn=https://swiftcn.vercel.app/r/{name}.json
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
| `glass-tabs` | Choices on a glass capsule with a sliding accent thumb | Segmented `Picker` on glass |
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

## More Liquid Glass: GlassyUI

swiftcn keeps its glass cheap: a `backdrop-filter` blur with a tint and an edge highlight, so a window
full of controls stays smooth. When you want glass that really bends what is behind it, and can
afford the cost, [GlassyUI](https://glassyui.com) has heavier Liquid Glass versions of many of the
same controls (refracting rims in Chromium, WebGL2 scenes). They are also a shadcn registry:

```bash
npx shadcn@latest add @glassyui/glass-button
```

| swiftcn item | GlassyUI replacement | Differences |
| --- | --- | --- |
| `button` | [`glass-button`](https://glassyui.com/components/glass-button) | Optional refracting rim lens (Chromium only) |
| `glass` | [`glass-surface`](https://glassyui.com/components/glass-surface), [`glass-panel`](https://glassyui.com/components/glass-panel) | Panel, card and pill shapes |
| `glass-tabs` | [`glass-segmented-control`](https://glassyui.com/components/glass-segmented-control), [`glass-tabs`](https://glassyui.com/components/glass-tabs) | The selection can be dragged |
| `text-field` | [`glass-input`](https://glassyui.com/components/glass-input), [`glass-textarea`](https://glassyui.com/components/glass-textarea) | Recessed fields; no search field |
| `toggle` | [`glass-switch`](https://glassyui.com/components/glass-switch) | Two sizes instead of three |
| `checkbox` | [`glass-checkbox`](https://glassyui.com/components/glass-checkbox) | |
| `radio-group` | [`glass-radio-group`](https://glassyui.com/components/glass-radio-group) | |
| `menu` | [`glass-menu`](https://glassyui.com/components/glass-menu) | |
| `popup-button` | [`glass-select`](https://glassyui.com/components/glass-select) | The list opens below the button, not over it |
| `popover` | [`glass-popover`](https://glassyui.com/components/glass-popover) | |
| `sheet` | [`glass-sheet`](https://glassyui.com/components/glass-sheet) | Slides in from a screen edge instead of dropping from the top |
| `alert` | [`glass-dialog`](https://glassyui.com/components/glass-dialog) | A general modal; GlassyUI's own `glass-alert` is an inline banner |
| `tooltip` | [`glass-tooltip`](https://glassyui.com/components/glass-tooltip) | No 700 ms help-tag delay |
| `kbd` | [`glass-kbd`](https://glassyui.com/components/glass-kbd) | No per-platform shortcut labels |
| `slider` | [`glass-slider`](https://glassyui.com/components/glass-slider) | Also does ranges |
| `progress` | [`glass-progress`](https://glassyui.com/components/glass-progress), [`glass-spinner`](https://glassyui.com/components/glass-spinner) | |
| `chip` | [`glass-badge`](https://glassyui.com/components/glass-badge) | |

`context-menu`, `separator`, `source-list`, `content-unavailable` and `form-section` have no
GlassyUI counterpart. GlassyUI adds pieces swiftcn doesn't have, such as
[`glass-command`](https://glassyui.com/components/glass-command),
[`glass-toast`](https://glassyui.com/components/glass-toast),
[`glass-dock`](https://glassyui.com/components/glass-dock),
[`glass-accordion`](https://glassyui.com/components/glass-accordion),
[`glass-lens`](https://glassyui.com/components/glass-lens) and
[`glass-scene`](https://glassyui.com/components/glass-scene).

Before you swap a component, keep in mind:

- **Performance.** Refraction and the WebGL2 effects cost far more than swiftcn's blur. Use them for
  a few hero controls, not every row of a list.
- **Primitives.** GlassyUI is built on Radix UI, swiftcn on Base UI. Props differ (`asChild` against
  `render`), so check each call site.
- **Theming.** GlassyUI installs to `components/glassyui`, reads its own theme (`data-lg-theme` on the
  root, or `GlassProvider`) and doesn't use swiftcn's `--tint` or macOS control metrics. Mixed
  side by side, the two won't match exactly.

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
- Vercel deploys the registry and the showcase (`pnpm build`, output `out/`) on every push to
  `main`. CI (`.github/workflows/ci.yml`) runs lint, typecheck and the build on pushes and pull
  requests.

## License

[MIT](LICENSE)
