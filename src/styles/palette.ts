/**
 * Palette: cool paper, charcoal, sage. The one place the colours live: `palette-plugin.ts` turns them into the CSS
 * variables behind the Tailwind colours (`--primary-hover` for `primaryHover`).
 */
export const palette = {
  background: '#f6f7f5', // paper
  foreground: '#484848', // charcoal, the wordmark grey
  card: '#ffffff', // surface
  cardForeground: '#484848',

  primary: '#3d5a36', // deep sage: buttons, links, focus, eyebrows
  primaryForeground: '#ffffff',
  primaryHover: '#2c4227',

  secondary: '#484848', // body text: charcoal
  secondaryForeground: '#ffffff',

  tertiary: '#2a2d2b', // ink: headings

  sand: '#e6ece3', // mist: soft section band
  sageSoft: '#c9d6c3', // selection, quiet fills
  sage: '#90a488', // logo green: graphic only, never text or controls

  muted: '#e6ece3',
  mutedForeground: '#636a62',

  error: '#a3261b', // invalid form fields: >= 4.5:1 on card and paper, also passes 3:1 as a border

  accent: '#3d5a36', // same as primary: there is no second accent
  accentForeground: '#ffffff',

  deep: '#26352a', // the dark band (footer)
  onDeep: '#eef2ec',
  onDeepMuted: '#b7c2b3',
  primaryOnDeep: '#a8bca0',

  border: '#d5ddd1', // line
  input: '#7b8478', // line-strong, >= 3:1 (WCAG 1.4.11)
  ring: '#3d5a36',
} as const;
