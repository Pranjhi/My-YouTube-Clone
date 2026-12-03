---
name: Frame
description: A quiet editorial screening room for a curated video collection.
colors:
  bg: "#111211"
  panel: "#1c1e1b"
  line: "#30332e"
  text: "#f1f0e9"
  muted: "#a6aaa1"
  accent: "#f9a076"
  active-nav: "#2b2922"
  watch-paper: "#f0f2df"
  watch-ink: "#182016"
  radar: "#181a17"
  toast: "#30382b"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(28px, 3vw, 44px)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-1.2px"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(25px, 2.4vw, 37px)"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-1px"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    letterSpacing: "-0.5px"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "14px"
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    letterSpacing: "1.3px"
rounded:
  action: "5px"
  filter: "6px"
  navigation: "7px"
  search: "8px"
  thumbnail: "10px"
  feature: "12px"
spacing:
  compact: "8px"
  control: "12px"
  feature-gap: "24px"
  desktop-gutter: "42px"
  mobile-gutter: "20px"
components:
  watch-action:
    backgroundColor: "{colors.watch-paper}"
    textColor: "{colors.watch-ink}"
    rounded: "{rounded.action}"
    padding: "12px 16px"
  filter-selected:
    backgroundColor: "{colors.text}"
    textColor: "#111"
    rounded: "{rounded.filter}"
    padding: "8px 17px"
  search:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.search}"
    padding: "11px 16px"
  nav-active:
    backgroundColor: "{colors.active-nav}"
    textColor: "{colors.accent}"
    rounded: "{rounded.navigation}"
    padding: "13px 15px"
---

# Design System: Frame

## Overview

**Creative North Star: "A quiet editorial screening room"**

Warm charcoal surfaces hold real film imagery; peach marks selection and small actions. Manrope headings give the collection an editorial rhythm, while compact DM Sans controls support browsing. This records the implemented world in `src/frame/Frame.jsx` and `src/frame/frame.css`, not a seed or a finished-review verdict.

**Key Characteristics:**
- Image-led film discovery.
- Warm dark panels and restrained peach accents.
- Compact library navigation with persistent local lists.

## Colors

### Primary
- **Peach accent:** selection, focus outlines, saved states, creator links and small editorial markers.

### Neutral
- **Warm charcoal / panel / radar:** base, search and action surfaces, and the learning-picks panel.
- **Warm white / muted gray:** primary reading and supporting metadata.
- **Quiet line:** structural dividers and filter outlines.
- **Watch paper and ink:** the feature's light call to action.

## Typography

Manrope supplies the wordmark, intro, feature, section and player headings. DM Sans supplies body copy and controls. Fonts are imported from Google Fonts with sans-serif fallbacks; availability depends on the network.

The frontmatter records desktop roles. Feature headings become (34px) and intro headings become (29px/1.22) at the mobile breakpoint. Video titles use DM Sans (14px/1.5, weight 500), increasing to (15px) on mobile. Supporting creator names use (11px), increasing to (12px). Small labels remain deliberately compact (9–12px); no global line-height or larger accessibility mode is implemented.

## Layout

A sticky header (90px) sits above a fixed left rail (234px); the main content offsets by the rail width and uses (42px) side padding, capped at (1800px). The feature/picks grid uses (1.8fr / minmax(260px, 1fr)) with a (24px) gap. Video cards use three columns with (30px 22px) gaps and (16:9) thumbnails.

At widths up to (1150px), the rail narrows to (195px), main padding becomes (32px 25px 0), picks and edition metadata hide, the feature occupies one column, and cards use two columns. At widths up to (650px), the sticky header is (144px), search occupies its second row at top (86px) with height (44px), and main content has no rail offset. The mobile rail starts below the header, is (245px) wide, and uses both an off-canvas transform and `visibility: hidden` while closed. Opening it exposes the rail and a scrim below (144px). Cards become one column; the feature becomes (1.15) aspect ratio. At widths from (1700px), main padding becomes (50px 65px 0) and feature content gets (45px) padding.

## Elevation & Depth

No box shadows are used. Tonal panels, thin dividers, image overlays and fixed-layer ordering establish depth. The film feature combines two dark green-black gradients to preserve readable copy. The mobile scrim dims content under navigation.

## Shapes

Soft rectangles follow the frontmatter's observed radii. Images are clipped to rounded thumbnails and features; play, avatar and status markers use circles. Cards have no enclosing box or raised shell.

## Components

- **Navigation:** muted icon/text rows, peach text on a warm selected panel, panel fill on hover. Mobile toggle exposes `aria-expanded`; the closed mobile rail is hidden. No focus trap is implemented for this navigation drawer.
- **Search:** bordered dark panel with a labeled transparent input and conditional clear button. Search filters title and creator within the current curated library, rather than querying YouTube.
- **Filters:** outlined compact buttons; selected filters invert to warm white with dark text. Category and page filters combine with search.
- **Video cards:** real thumbnail, category tag, two-line title, creator link and separate save toggle. Hover scales imagery (1.035) over (0.3s ease-out); play opacity appears on hover or keyboard focus over (0.2s).
- **Player:** (16:9) privacy-enhanced YouTube iframe, creator/source links, save and like buttons. Opening a video adds it to local history; the hash selects the opened video.
- **Feedback and empty states:** muted dashed empty panel with recovery action; status toast clears after (4000ms). Save, like and history arrays persist under `frame-library`; malformed or unknown IDs are filtered out and storage failure leaves session state with a notice.
- **Accessibility:** skip link, labeled icon controls, pressed states, iframe title and peach focus outlines (2px, offset 4px). Reduced-motion preference removes transitions and smooth scrolling. These are source-observed provisions, not an accessibility certification.

## Do's and Don'ts

### Do:
- **Do** preserve the warm dark palette, image-led hierarchy and flat card treatment.
- **Do** preserve keyboard focus, pressed states, reduced-motion behavior and the hidden closed mobile rail.
- **Do** keep local-only behavior and curated collection limits visible in product copy.

### Don't:
- **Don't** present local saves or likes as account-synced activity.
- **Don't** invent live search, subscriptions, view counts or catalog entries.
- **Don't** replace provenance-backed imagery with uncredited assets; consult `docs/asset-provenance.json`.
