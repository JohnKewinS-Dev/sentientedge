# Design Brief: SentientEdge

## Direction
Premium, data-focused sentiment analysis dashboard with refined minimalism and strategic mint accents. Clean visual hierarchy optimized for competitive intelligence insights.

## Tone
Modern, trustworthy, analytical—clarity over decoration.

## Differentiation
Deep forest green sidebar creates visual anchor; mint accent system guides user attention through data layers.

## Palette

| Token | OKLCH | Hex | Purpose |
|-------|-------|-----|---------|
| Primary (Mint) | 0.66 0.10 142 | #3ABC88 | Buttons, highlights, active states |
| Dark Mint | 0.53 0.08 143 | #1F9E6E | Headings, hierarchy, sidebar active |
| Sidebar | 0.33 0.04 143 | #0D5A3C | Fixed left nav background |
| Background | 0.98 0.02 142 | #F0FAF5 | Page surface, pale mint tint |
| Card | 1.0 0 0 | #FFFFFF | Content containers, elevated |
| Border | 0.86 0.08 143 | #A8E8CC | Card outlines, dividers |
| Text Primary | 0.15 0.02 143 | #042318 | Body copy, headlines |
| Muted | 0.66 0.10 142 | #3ABC88 | Secondary text, disabled states |
| Alert Red | 0.55 0.22 25 | #A32D2D | Errors, critical status |
| Alert Amber | 0.40 0.12 80 | #7A5C00 | Warnings, caution |
| Alert Green | 0.82 0.10 140 | #0D6F47 | Success, positive sentiment |

## Typography
**Display:** General Sans (700) — headlines, KPI labels, nav  
**Body:** General Sans (400/500) — content, descriptions, tables  
**Mono:** JetBrains Mono (400) — data values, timestamps, code

## Elevation & Depth
- Card shadow: 0 1px 3px rgba(0,0,0,0.04)
- Elevated shadow: 0 4px 12px rgba(0,0,0,0.08)
- Mint glow on interactive: subtle 20px radius, 10% opacity
- Sidebar: solid background, no shadow

## Structural Zones

| Zone | Background | Border | Purpose |
|------|-----------|--------|---------|
| Sidebar (fixed left, 220px) | oklch(var(--sidebar)) | oklch(var(--sidebar-border)) | Navigation, user profile |
| Top bar (fixed, full width) | oklch(var(--card)) | oklch(var(--border)) bottom | Brand selector, time range, live indicator |
| Main content | oklch(var(--background)) | — | Page body, pale mint tint |
| Card/Section | oklch(var(--card)) | oklch(var(--border)) | Content blocks, 1px solid |
| Chart area | oklch(var(--background)) | — | Data visualization containers |
| Footer/Stats | oklch(var(--muted)) / 0.2 | — | Secondary info zones |

## Spacing & Rhythm
- Base unit: 8px  
- Dense (data tables): 8px/12px padding  
- Comfortable (cards): 16px/20px padding  
- Generous (hero sections): 24px/32px padding  
- Gap between cards: 16px

## Component Patterns
- KPI cards: white, mint border, left accent bar (4px, primary color)
- Badges: mint background with dark mint text; red/amber/green for sentiments
- Buttons: primary (mint bg, white text), secondary (transparent, mint border)
- Inputs: white, mint border on focus, no rounded corners
- Charts: Recharts with custom OKLCH colors, no default styling
- Tooltips: white card, mint border, shadow-elevated

## Motion
- Page transitions: fade-in 200ms + translateY(-8px) 
- New feed items: slide-in-top 300ms
- Badge updates: pulse-mint 2s infinite
- Hover state: scale(0.98) on buttons, bg transition 150ms
- Loading skeleton: mint shimmer gradient

## Constraints
- Minimum viewport: 1280px  
- No generic gradients or animations  
- All colors use OKLCH tokens, no hex literals in components  
- Sidebar always visible (no mobile collapse)  
- Live data updates every 5–60s per section

## Signature Detail
Live mint pulsing dot in top bar + "Live" label; provides real-time status indicator. Sentiment data flows from competitors (blue/amber/pink) → own brand (mint green) visual feedback.
