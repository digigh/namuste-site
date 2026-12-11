# Namusté — Design System

## Fonts
- **Sans (primary):** `Plus Jakarta Sans` → fallback `DM Sans`, system sans
- **Serif (italic accent words):** `Newsreader` → fallback `Playfair Display`, Georgia
- **Handwritten (rare accent):** `Caveat`
- Headings: `font-weight: 400`, `letter-spacing: -0.02em`

## Color Tokens

### Light theme (`:root` — default, rest of site)
| Token | Value |
|---|---|
| `--bg` | `#FFFFFF` |
| `--bg2` / `--bg3` | `#F5FBF8` / `#EFFAF5` |
| `--surface` / `--surface2` / `--surface3` | `#FFFFFF` / `#F3F8F5` / `#E8F3ED` |
| `--text-ivory` (headings/body-strong) | `#0B0F0D` |
| `--text-body` | `#33403A` |
| `--text-muted` | `#5B6A62` |
| `--text-dim` | `#93A199` |
| `--green` | `#2F6E1A` |
| `--green-luminous` (primary accent) | `#76C043` |
| `--green-deep` | `#1F4D10` |
| `--coral` (error/missed/overdue only) | `#E14C3C` |
| `--border` / `--border2` | `rgba(11,15,13,.08)` / `.14` |
| `--hero-bg-gradient` | `linear-gradient(180deg,#DFF3EA 0%,#EFFAF5 32%,#FFFFFF 62%)` |

### Dark theme (`.dark` class, toggled — used on `/experience`)
| Token | Value |
|---|---|
| `--bg` | `#0A0D0C` |
| `--bg2` / `--bg3` | `#0D1512` / `#111815` |
| `--surface` / `--surface2` / `--surface3` | `#141A17` / `#1C2420` / `#242E28` |
| `--text-ivory` | `#F5F5F0` |
| `--text-body` | `#C7D0CB` |
| `--text-muted` | `#8C9992` |
| `--text-dim` | `#5C6862` |
| `--green` | `#76C043` |
| `--green-luminous` (primary accent) | `#9BEA16` |
| `--coral` | `#F87171` |
| `--border` / `--border2` | `rgba(255,255,255,.08)` / `.14` |
| `--hero-bg-gradient` | `radial-gradient(120% 100% at 15% 10%,#16211C 0%,#0A0D0C 55%)` |

Green = brand/success/primary CTA. Coral = reserved strictly for missed/unresolved/overdue states — never decorative.

## Surfaces & Depth
- **Glass cards:** `--glass-bg` (60% white / dark surface), `--glass-border`, `blur(18px)`, `--shadow-subtle: 0 20px 60px rgba(…,.12)`
- **Radius scale:** base `--radius: 0.625rem` (10px), scaled up to `--radius-4xl` (≈26px) for big cards/pills
- Primary buttons/pills: full `999px` radius, signature gradient `linear-gradient(135deg,#00E575 0%,#00B853 45%,#9BEA16 100%)` with dark text `#05180D`

## Illustration / Imagery Style
- **No flat illustration library** — the site uses real-looking **UI mockup screenshots** (JPG cards) per profession/industry (`doctors-screen.jpg`, `agri-screen.jpg`, etc.) framed in glass cards, not drawn illustrations.
- **Icons:** [lucide-react](https://lucide.dev) line icons throughout (thin stroke, consistent sizing), used inside small rounded-square gradient "icon chips."
- **3D icons (experience pages only):** a few CC0 3D icon renders from 3dicons.co (chat bubble, calendar, mic) used as floating notification cards.
- **Accent motif:** small mono-font pill "kicker" tags (`SF Mono`, uppercase, letter-spaced, green) above headings — used site-wide as a section label pattern.
- **Typographic accent:** key words in headings set in italic serif (`Newsreader`) and colored green — the one recurring "brand flourish."

## Theme Switching
Dark mode is applied by adding `className="dark"` to any subtree (not just `<html>`) — all `var(--*)` tokens flip automatically for that scope. Used today to run the `/experience` page fully dark while the rest of the site stays light.
