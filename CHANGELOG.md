# Optimization Changelog

## What changed
- Trimmed unused Google Font weight variants:
  - Space Grotesk: 400,500,600,700 → 600,700 only
  - IBM Plex Mono: 400,500 → 400 only
- Fewer font files requested on initial load, reducing render-blocking time before first paint.

## Result
- Performance: 88 → 91
- Accessibility: 92-95 (no changes needed, already above target)

## Next step if given more time
- Self-host the fonts instead of loading from fonts.googleapis.com, to remove the external round-trip entirely and push FCP/LCP further down.gi