# Review Intelligence System — Design Brief

| Aspect | Direction |
|--------|-----------|
| **Purpose** | Analytics dashboard for smart purchase decisions using NLP sentiment analysis, price comparison, and trust signals |
| **Tone** | Refined, data-driven, trustworthy — premium analytics suitable for academic presentation and real-world deployment |
| **Differentiation** | Dark navy/slate foundation with vibrant violet accents (sparingly), emerald success indicators, amber highlights for best deals — intentional color hierarchy for data clarity |

## Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | 0.99 0 0 | 0.145 0 0 | Page background |
| Card | 1.0 0 0 | 0.18 0 0 | Elevated surfaces, chart containers |
| Foreground | 0.15 0 0 | 0.95 0 0 | Body text, high contrast |
| Border | 0.9 0 0 | 0.28 0 0 | Subtle dividers |
| Accent | 0.7 0.15 280 | 0.65 0.25 280 | Interactive highlights (violet/indigo) |
| Success | 0.65 0.23 150 | 0.55 0.18 150 | Rating badge, positive sentiment |
| Warning | 0.72 0.23 65 | 0.60 0.21 65 | Best deal highlight (amber) |
| Chart-1 | 0.65 0.22 40 | 0.49 0.24 264 | Positive sentiment (green) |
| Chart-2 | 0.6 0.12 185 | 0.7 0.17 162 | Negative sentiment (red) |
| Chart-3 | 0.4 0.07 227 | 0.77 0.19 70 | Neutral sentiment (gray) |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | Bricolage Grotesque | Dashboard title, section headers |
| Body | General Sans | Content, labels, metadata |
| Mono | Geist Mono | Price values, ratings, data fields |

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card border-b` | Search bar, app identity |
| Main Content | `bg-background` | Grid of chart/data cards |
| Cards | `bg-card border border-white/5` | Sentiment chart, price table, authenticity meter |
| Table Rows | Hover: `bg-muted/20`, Best Deal: `bg-warning/10` | Price comparison with emphasis |
| Footer | `bg-muted/20 border-t` | Metadata, attribution |

## Component Patterns

- **Rating Badge**: `badge-success` — emerald pill with AI score out of 10, "Worth Buying" label
- **Best Deal Row**: `bg-warning/10` with `text-warning` — amber highlight without aggression
- **Chart Container**: `chart-container` — card-elevated surface with subtle white/5 border
- **Interactive States**: `hover:bg-muted/40 transition-smooth` — gentle affordance without color flash

## Motion & Micro-interactions

- All interactive elements: `transition-smooth` (0.3s cubic-bezier ease)
- Chart reveals on mount (optional Recharts animation)
- Table row hover: subtle background shift

## Constraints

- Never use raw hex or named colors — all OKLCH via CSS variables
- Accent color only for interactive highlights, not background fills
- Maintain AA+ contrast in both light and dark modes
- Card-based grid responsive: `sm: full-width`, `md: 2-column`, `lg: 3-column`

## Signature Detail

Violet accent (L 0.65, H 280) used sparingly for CTA buttons and active states — creates premium tech feel without visual chaos. Pairs with emerald success (H 150) for positive reinforcement and amber warning (H 65) for best-deal attention, forming a balanced, functional color story suitable for data visualization.
