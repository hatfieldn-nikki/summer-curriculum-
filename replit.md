# STEAM Camp Dashboard — Bayview YMCA Y Summer Camp

A vibrant, kid-friendly "walk-in ready" dashboard for STEAM summer camp staff working with ages 5–11. Pure static site: Python `http.server` on port 5000 — no build step.

## Stack
- **HTML/CSS/JS** — fully static, no framework
- **Python 3 `http.server`** — port 5000
- **Fonts**: Lilita One (headings), Fredoka (body) via Google Fonts
- **Storage**: `localStorage` key `steamCampChecks.v2` — checkbox state per week+day

## Design tokens
`--sky #a9c8f5` · `--cream #efe6d2` · `--orange #ef6f4a` · `--lavender #c8a8e2` · `--green #58c45c` · `--yellow #f3e36b` · `--teal #4ecdc4` · `--coral #ff8a73` · `--ink #14110f`

## Files
| File | Purpose |
|------|---------|
| `index.html` | Shell: hero, no-program banner, week tabs, nav-divider, 7 day tabs, schedule toggle, day-view mount |
| `styles.css` | All CSS — tokens, segments, rotation, PE, logistics, context banner |
| `app.js` | All JS — data constants, renderers, routing, checkbox logic |
| `data.js` | ~1807 lines — 42 activities across 4 weeks |

## Navigation
- **VALID_DAYS**: `["mon","tue","wed","thu","fri","pe","log"]`
- **Hash routing**: `#week2/wed` → sets currentWeek + currentDay → `renderView()`
- **Week tabs**: Week 1–4
- **Day tabs**: MON (Library Day) · TUE (Craft Corner + Group Rotation) · WED (Park Day) · THU (Craft Corner + Group Rotation) · FRI (Field Trips) · PE (Games + Fun) · LOG (Logistics)

## No-Program Days
Yellow banner at top: **June 19 (Juneteenth)** · **July 3 (July 4th Holiday)**

## Rendering rules
| Day | renderView output |
|-----|-------------------|
| mon | ctx-banner + renderSteamPBL(wk,day) + otherSegs + ENRICHMENT_MON (accordion) |
| tue | ctx-banner + renderSteamPBL(wk,day) + otherSegs + Craft Corner accordion |
| wed | ctx-banner + renderSteamPBL(wk,day) + otherSegs + ENRICHMENT_WED (accordion) |
| thu | ctx-banner + renderSteamPBL(wk,day) + otherSegs + Craft Corner accordion |
| fri | ctx-banner + renderFieldTripView() |
| pe  | ctx-banner + renderPeView() (collapsible sections) |
| log | ctx-banner + renderLogisticsView() |

## STEAM PBL (merged accordion)
`renderSteamPBL(weekKey, dayKey)` — a single collapsible accordion combining:
1. **Morning PBL sub-section** (9:45–10:30 AM) — MORNING_PBL[weekKey] activities
2. **Idea Lab sub-section** (10:40–11:50 AM) — the day's Idea Lab segment from data.js
Idea Lab segments are **filtered out** of `day.segments` in renderView (they appear inside STEAM PBL instead).

## Accordion pattern
All segments now use `wrapAccordion(uid, theme, icon, eyebrow, title, time, bodyHtml)` or the inline accordion pattern in `renderSegment` / `renderEnrichmentSegment`. Each segment header is a `<button class="seg-toggle">` with `aria-expanded` and a caret icon. Body is `<div class="seg-body" hidden>`.

## Library/Park sub-phases
Library (Mon) and Park (Wed) segments auto-detect via `isLibraryOrPark(seg)` (checks eyebrow for "library"/"park") and inject `TRIP_PHASES_HTML` inside the accordion: Travel/Safety · Focused Activity · Open Exploration · Cleanup/Return.

## Craft Corner Rotation (Tue/Thu 1:30–3:45 PM)
Wrapped in a `wrapAccordion` with uid "craft-rotation-tue" / "craft-rotation-thu". Two-column layout:
- **Group A** — ✂️ Scrapbooking (CRAFT_CORNER_ACTIVITIES)
- **Group B** — 💻 Digital Literacy Games (Typing.com + logic puzzles — Khan Academy removed)

## Tuesday W1 Craft Corner Station B
Replaced "Tower Math Mission" with "Write It, Measure It, Build It!" — writing mini books, measuring with rulers, building dioramas.

## Context Banner
Dark ink banner at top of every view — shows: `Week N: [Title] · 📅 [Day] [Sub-label]` + a tip about checking off supplies. Hides tip on mobile.

## PE View (collapsible)
Two teal toggle buttons — Community Builders and PE Games — collapsed by default. Click to expand.

## Logistics View (`/log`)
Staff reference: no-program dates, rotation timing grid, Group A/B setup checklists, staff role assignments, daily timing 8 AM–5:30 PM.

## Content
| Week | Theme | Activities in data.js |
|------|-------|----------------------|
| 1 | STEAM Explorers | ~12 |
| 2 | Creative STEAM | ~10 |
| 3 | Sports Around the World | ~10 |
| 4 | Little Chefs, Big Flavors | ~10 |
