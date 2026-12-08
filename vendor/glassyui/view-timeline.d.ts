// Not part of GlassyUI. TypeScript 5.9's DOM types don't have ViewTimeline yet, which
// lib/use-refraction-filter.tsx uses after checking that the browser has it.
// https://developer.mozilla.org/docs/Web/API/ViewTimeline

declare class ViewTimeline extends AnimationTimeline {
  constructor(options?: { subject?: Element; axis?: "block" | "inline" | "x" | "y"; inset?: string })
  readonly source: Element | null
  readonly axis: "block" | "inline" | "x" | "y"
  readonly subject: Element
  readonly startOffset: CSSNumericValue
  readonly endOffset: CSSNumericValue
}
