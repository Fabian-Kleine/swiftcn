# Vendored GlassyUI

Components from [GlassyUI](https://glassyui.com) ([source](https://github.com/alexburlis/glassyui),
MIT, see [LICENSE](LICENSE)), used only by the showcase's "Side by side" section to compare them
with swiftcn. They are not part of the swiftcn registry.

The files are the registry output of `glass-button`, `glass-slider`, `glass-switch`,
`glass-segmented-control`, `glass-checkbox` and `glass-progress` from `https://glassyui.com/r/<name>.json`
(GlassyUI `main@afe6760`), unchanged. To refresh them, download those JSON files again and write
each entry of `files` to its `target`, without the leading `components/glassyui/`.

Their Radix UI dependencies are devDependencies of this repo. ESLint skips this folder.
`view-timeline.d.ts` is ours: it types `ViewTimeline`, which TypeScript's DOM types don't have yet.
