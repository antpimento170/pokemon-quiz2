# Pokemon Quiz Design Brief

## Tone & Differentiation
Playful, energetic, approachable quiz game interface. Pokemon-inspired color palette applied with restraint. Focused on clarity and accessibility for all ages.

## Aesthetic & Inspiration
Pokemon red & yellow energy. Clean card-based layout. Premium modern tech with personality. High contrast for readability. No animations per brief.

## Color Palette (OKLCH)
| Token | Light | Dark |
|-------|-------|------|
| Primary (Red) | 0.54 0.25 14 | 0.72 0.22 14 |
| Secondary (Yellow) | 0.82 0.20 90 | 0.88 0.18 90 |
| Accent (Blue) | 0.58 0.22 262 | 0.68 0.20 262 |
| Background | 0.97 0.01 50 | 0.15 0.03 260 |
| Foreground | 0.18 0.02 260 | 0.95 0.01 50 |
| Card | 0.99 0 0 | 0.22 0.03 260 |
| Border | 0.88 0.02 50 | 0.32 0.03 260 |

## Typography
| Role | Font | Usage |
|------|------|-------|
| Display | Space Grotesk | Quiz title, headers |
| Body | DM Sans | Questions, answers, UI text |
| Mono | Space Mono | Scores if needed |

## Structural Zones
| Zone | Treatment | Purpose |
|------|-----------|----------|
| Header | Elevated card with primary red bg, white text | Quiz title, branding |
| Progress Bar | Secondary yellow accent bar | Question X/10 visual indicator |
| Question Card | White/dark card with border, ample padding | Current question display |
| Answer Buttons | Full-width rounded buttons, primary red hover | Interactive answer selection |
| Score Area | Secondary yellow highlight | Cumulative score display |
| Footer | Light muted background | Optional branding |

## Spacing & Rhythm
Mobile-first responsive. 1rem base spacing. Cards use 1.5rem padding. Buttons use 1rem padding. 12px border-radius for friendliness.

## Component Patterns
- **Start Screen**: Hero layout, centered Begin Quiz button
- **Quiz Container**: Card-based question display, 4 answer options stacked
- **Progress Indicator**: Top bar or badge showing Q#/10
- **Score Display**: Header-mounted secondary yellow badge
- **Results Screen**: Final score, replay button

## Motion Constraints
No animations (per brief). Instant state transitions. Clear visual feedback on button hover/active states.

## Signature Detail
Pokemon color palette (red primary, yellow secondary, electric blue accent) applied to interactive elements. Progress tracking visible at all times. Card-based layout ensures mobile clarity.

## Dark Mode
Deep charcoal backgrounds (L ~0.15). Yellow and red pop more on dark. Full color inversion for borders/text. Maintained AA+ contrast throughout.

## Browser Support
Modern browsers. Mobile-first responsive design. Touch-friendly button sizing (44px minimum).
