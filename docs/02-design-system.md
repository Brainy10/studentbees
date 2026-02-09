# Student Bees — Design System Specification

## Color Philosophy
The Student Bees palette is rooted in **honey, warmth, and earth.** It evokes a sunlit afternoon in a Santa Barbara garden — golden light, warm soil, and the comfortable feeling of a trusted neighbor dropping by. Both light and dark modes must feel like the same brand.

### Light Mode Palette
| Token | HSL | Rationale |
|-------|-----|-----------|
| `--background` | 40 33% 97% | Warm cream, not sterile white |
| `--foreground` | 28 30% 18% | Deep warm brown, not cold black |
| `--primary` | 36 90% 50% | Rich amber-honey, warmer than caution yellow |
| `--primary-foreground` | 0 0% 100% | Clean white on amber |
| `--secondary` | 28 25% 22% | Dark espresso brown |
| `--secondary-foreground` | 40 30% 96% | Cream text on dark |
| `--muted` | 38 22% 91% | Warm oatmeal |
| `--muted-foreground` | 28 12% 40% | Readable warm gray (raised from 45% for seniors) |
| `--accent` | 38 28% 89% | Soft honey tint for highlighted backgrounds |
| `--card` | 38 30% 99% | Near-white with honey breath |
| `--border` | 36 18% 86% | Warm sand border |

### Dark Mode Palette (WARM, not blue)
| Token | HSL | Rationale |
|-------|-----|-----------|
| `--background` | 25 15% 8% | Dark walnut, not pure black |
| `--foreground` | 38 15% 88% | Warm parchment, not blue-white |
| `--primary` | 36 85% 52% | Same amber family, slightly brighter for contrast on dark |
| `--secondary` | 38 18% 85% | Light warm for buttons on dark |
| `--secondary-foreground` | 25 20% 12% | Dark text on light buttons |
| `--muted` | 25 10% 14% | Dark charcoal-brown |
| `--muted-foreground` | 35 10% 55% | Warm gray, readable |
| `--accent` | 30 18% 16% | Subtle warm elevation |
| `--card` | 25 12% 11% | Slightly lifted from background |
| `--border` | 28 10% 20% | Subtle warm border |

## Typography Scale
- **Base body:** 17px (1.0625rem) — larger for senior accessibility
- **Serif headings (Lora):** Used for section titles and emotional pull quotes
- **Sans body (Inter):** Used for all body text, form labels, UI chrome
- **Letter-spacing:** Section labels get `tracking-widest uppercase` treatment for elegant section intros
- **Line-height:** Body text at `leading-relaxed` (1.625). Testimonial quotes at `leading-loose` (2.0).

## Spacing Rhythm
Three section cadences to break monotony:
1. **Standard sections:** `py-20 md:py-28`
2. **Feature/highlight sections:** `py-24 md:py-32`
3. **Compact dividers (Service Area):** `py-12 md:py-16`

## Component Tokens
- **Icon containers:** Rounded-full with `bg-primary/10` fill, `w-12 h-12` default, `w-16 h-16` for hero features
- **Section labels:** Small uppercase tracking-widest text above headings for section identity
- **Cards:** Use the Card component with consistent `p-8` padding. No nested cards.
- **Buttons:** Use built-in variants only. Primary for main CTAs, outline for secondary actions.
