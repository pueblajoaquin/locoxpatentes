# Locos x Patentes — Design system

## Identity

- **Name:** Locos x Patentes
- **Style:** dark background, a single accent color (yellow), the license plate as the main element
- **UI language:** Spanish (es-AR)
- **Shadows and gradients:** none

## Colors

| Variable | Value | Use |
|---|---|---|
| `--color-bg` | `#14161a` | Page background; text on yellow |
| `--color-surface` | `#1e2128` | Cards |
| `--color-border` | `#2a2e36` | Dividers |
| `--color-text` | `#f2f0ea` | Primary text |
| `--color-muted` | `#a9adb5` | Secondary text |
| `--color-accent` | `#f5c400` | Primary button, section titles, first place |
| `--color-error` | `#ff8a80` | Errors, rejections |
| `--color-success` | `#7ddc8f` | Approvals |

## License plate colors

| Variable | Value | Use |
|---|---|---|
| `--color-plate-paper` | `#f7f7f4` | Plate background |
| `--color-plate-ink` | `#111111` | Letters and border |
| `--color-plate-band` | `#1e4fa8` | "ARGENTINA" band |

## Typography

| Variable | Font | Use |
|---|---|---|
| `--font-display` | Barlow Condensed (600, 700) | Plates, numbers, buttons, titles; uppercase |
| `--font-body` | Barlow (400, 500, 600) | General text |

| Style | Size | Weight |
|---|---|---|
| Large plate | Up to 100px | 700 |
| Highlighted number | 26px | 700 |
| Button | 22px | 700 |
| Section title | 15px | 600 |
| Text | 16px | 400 |
| Small text | 14px | 400 |

## Spacing

| Variable | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |

## Border radii

| Variable | Value | Use |
|---|---|---|
| `--radius-md` | 12px | Buttons, inputs |
| `--radius-lg` | 16px | Inner boxes, photos |
| `--radius-2xl` | 24px | Cards |
| `--radius-pill` | 999px | Badges |

## Sizes

| Variable | Value | Use |
|---|---|---|
| `--control-height` | 48px | Buttons and inputs |
| `--control-height-lg` | 56px | Primary button |
| `--page-max` | 1200px | Max content width |

## Components

| Component | Description | Variants |
|---|---|---|
| `Plate` | License plate | `sm`, `md`, `lg` |
| `Button` | Button | yellow, outlined, red |
| `Card` | Card with a yellow title | — |
| `Tabs` | Tabs | — |
| `RankRow` | Ranking row: position, name, value | — |
| `Badge` | Status of a submission | pending, approved, rejected, superseded |
| `Avatar` | User initial in a yellow circle | — |

## Home screen

| Order | Block | Content |
|---|---|---|
| 1 | Header | Logo (`frontend/public/favicon.svg`), "LOCOS X PATENTES", menu button (☰); nav links: `Punta actual`, `Enviar`, `Rankings`, `Info` (navigates to `/info`) |
| 2 | The top to beat | Large plate, avatar, username, date, time as top, sighting photo (4:3 crop, enlarges on tap) |
| 3 | Primary button | "Registrar nueva patente", yellow, full width, 56px tall; below it, an outlined "Cómo se juega" link to `/info#como-jugar` |
| 4 | Latest tops | Small plate, username, date and duration as top (`GET /api/history`); shows 4, "Ver todas" expands the list in place |
| 5 | Rankings | Tabs Avistamientos / Tiempo, top 5 |
| 6 | Enviar avistamiento | Full-width card (`#submit`) with the plate + photo submission form; on wide screens the form and "Mis envíos" sit side by side (visitors: prompt left, account buttons right); login/email prompts and "Mis envíos" for logged in users |

## Info screen (`/info`)

| Order | Block | Content |
|---|---|---|
| 1 | Header | Same header with links back to the home anchors (`/#top`, `/#submit`, `/#rankings`); `Info` is marked as the current page (`aria-current="page"`) and the logo goes to `/` |
| 2 | Cómo se juega | Full-width card (`#como-jugar`) always open with the 3 steps, plate examples and the "Creá tu cuenta y empezá" link to `/#submit` for visitors |
| 3 | Preguntas frecuentes | Full-width card (`#preguntas`) with 3 collapsible questions (`<details>/<summary>`), all collapsed by default |

The old `/preguntas` route redirects to `/info#preguntas`.

## Mobile and desktop

| | Mobile | Desktop |
|---|---|---|
| Columns | One | Two (from ~860px of content): top + buttons / latest tops + rankings; then the full-width submit card with two inner columns |
| Content width | Full, 16px on each side | Max 1200px |
| Cards | 20px padding, 20px radius | 28px padding, 24px radius |
| Large plate | Fills the container up to 100px (62px on a 390px phone), without a fixed floor, so it never overflows | Up to 100px |
| Menu | ☰ button | Links visible in the header |
