// Writes registry.json from scripts/registry-items.mjs, keeping the theme item's generated styles.
import { readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { items } from "./registry-items.mjs"

const root = fileURLToPath(new URL("..", import.meta.url))
const path = `${root}registry.json`
let previous = { items: [] }
try {
  previous = JSON.parse(await readFile(path, "utf8"))
} catch {}
const oldTheme = previous.items.find((item) => item.name === "theme")

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "swiftcn",
  homepage: "https://fabian-kleine.github.io/swiftcn",
  items: items.map((item) =>
    item.name === "theme" && oldTheme ? { ...item, cssVars: oldTheme.cssVars, css: oldTheme.css } : item,
  ),
}
await writeFile(path, JSON.stringify(registry, null, 2) + "\n")
console.log(`Wrote registry.json with ${items.length} items`)
