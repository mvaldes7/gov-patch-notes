# DESIGN.md

The current visual system of Gov Patch Notes, a Next.js static export on Cloudflare Pages. Unless another file is named, the styles below are in `src/app/globals.css`. Pixel equivalents of rem values assume the default 16px browser font size. Where the code is not consistent, this document records what is there instead of normalizing it.

## House rules

House rules win over the shared UI skills. The following rules were moved here from `AGENTS.md`.

### From the UI section

- **Every UI PR applies the web-interface-guidelines and make-interfaces-feel-better skills** and says so in the PR body.
- House rules win over the skills: 44px minimum hit areas, inputs 16px or larger, sentence case, light theme only, no emojis, no paid fonts, no new motion libraries (use CSS). Exception (Mike, Dec 4, 2026: "Keep the small labels in all caps as an exception"): small UI labels (tags, eyebrows, table headers) may be styled in all caps with CSS `text-transform`; the source text stays sentence case.

### From the rules added in PR 2

- Styles are hand-written CSS in `src/app/globals.css`. No CSS framework, no motion library. Fonts are self-hosted from `public/fonts/` (free, OFL only; see `public/fonts/README.md`).
- Small labels stay in all caps as a house-rule exception (ROADMAP D-12). Use CSS `text-transform` on sentence-case source text for tags, eyebrows and table headers. Do not change this without Mike's OK.

Other content rules that affect the interface remain in `AGENTS.md`, including the prohibition on agency seals and logos, the executive summary requirements, and the rule that unapproved reading text is never rendered.

## Color and themes

There is one theme: light. `html` sets `color-scheme: light`, and the viewport metadata in `src/app/layout.tsx` sets `colorScheme: "light"` and `themeColor: "#eae8de"`. There is no dark palette or theme switch. The independence strip and footer use dark backgrounds within this light theme.

Tokens in `:root` of `src/app/globals.css`:

| Token | Value | Notes |
|---|---|---|
| `--bg` | `#eae8de` | Page background (parchment) |
| `--surface` | `#f5f3ec` | Cards |
| `--ink` | `#1b2420` | Main text, strong dividers, footer background, focus outline |
| `--ink-2` | `#46504c` | Secondary text |
| `--ink-3` | `#5a635f` | Used for ghost timeline years and input placeholders |
| `--rule` | `#c8c5b4` | Light dividers |
| `--rule-strong` | `#a9a692` | Stronger borders, form field borders |
| `--teal` | `#005e5a` | Links, primary buttons, theme band |
| `--teal-dark` | `#00423f` | Hover color, independence strip |
| `--teal-tint` | `#d2e2dc` | Tinted highlights and comparison panels |
| `--ochre` | `#7a4f10` | Muted warm accent; Changed top borders and gap notes |
| `--ochre-tint` | `#eddcb8` | Changed tags and marks, waiting badges, form notices |
| `--red` | `#8a2b24` | Dropped; also contact form errors |
| `--red-tint` | `#f1d9d3` | Dropped and error backgrounds |
| `--green` | `#2a5a2c` | Added and approved |
| `--green-tint` | `#d9e7d0` | Added and approved backgrounds |

Other non-color tokens in the same `:root` block: `--font-ui`, `--font-serif`, `--wrap: 1200px`, and `--shadow-card: 0 0 0 1px rgb(60 55 30 / .10), 0 1px 2px -1px rgb(60 55 30 / .10), 0 2px 4px 0 rgb(60 55 30 / .05)`.

Not every color uses a token. These literal colors also appear in `src/app/globals.css`:

| Value | Where |
|---|---|
| `#fff` | Text on dark teal and ink backgrounds, theme band buttons, text input backgrounds |
| `#5c3a07` | Text of Changed tags and block marks, and waiting badges |
| `#c9b07a` | Inset outline of example tags |
| `#bfe0d9`, `#e6f2ef` | Theme band eyebrow and paragraph |
| `#d9dcd6`, `#b9beb6`, `#3a4540` | Footer text, footer headings and fine print, footer divider |
| `#3e2806` | Form notice text |
| `#eff0e6` | Second part of an impacts and risks card |
| `#eceadf`, `#e6e3d6` | 135-degree repeating stripes on the pending part, alternating every 10px |
| `rgb(27 36 32 / .03)`, `.04`, `.05`, `.08` | Subtle backgrounds: legend header (.03), table header (.04), questions and tab hover (.05), neutral tags (.08) |
| `rgb(255 255 255 / .14)`, `.4` | Theme band chips (.14), spinner track (.4) |
| `rgb(60 55 30 / ...)` | Card shadow, series card hover shadow, selected tab shadow |
| `rgb(0 94 90 / .15)` | Mobile tap highlight on `body` |

## Fonts

From `src/app/globals.css`, `public/fonts/README.md` and `src/app/layout.tsx`:

| Token | Stack | Use |
|---|---|---|
| `--font-ui` | `"Public Sans","Segoe UI",system-ui,-apple-system,sans-serif` | Body, navigation, buttons, tags, tables, forms |
| `--font-serif` | `"Source Serif","Source Serif 4","Source Serif Pro",Georgia,serif` | `h1` to `h3`, ledes, executive summary text, quotations, edition years, at-a-glance counts |

- All font files are self-hosted WOFF files in `public/fonts/`, under the SIL Open Font License 1.1. Each face uses `font-display: swap`. Only Public Sans is preloaded.
- Public Sans is a variable font declared for weights 100 to 900. The interface uses weights from 400 to 800.
- Source Serif has regular 400, italic 400, and a 600 file mapped to weights 600 to 700.
- No monospace font is defined.
- If a font is ever swapped for a paid or unclear-license one, `public/fonts/README.md` says to fall back to the system stack in `src/app/globals.css`.

## Typography

There is no shared type-scale token set. Sizes are written on each selector in `src/app/globals.css`.

| Element | Default | At 760px and below |
|---|---|---|
| `body` | `400 1.0625rem/1.6` (17px), UI font | `1rem` (16px) |
| `h1` | `2.625rem` (42px), letter spacing `-0.01em` | `2rem` (32px) |
| Home hero `h1` | `3.125rem` (50px), line height 1.1 | `2rem` (32px) |
| `h2` | `1.75rem` (28px) | `1.5rem` (24px), unless a more specific selector overrides it |
| `h3` | `1.25rem` (20px), line height 1.3 | unchanged |
| `h4` | UI font, 700, `.8125rem` (13px), uppercase, letter spacing `.06em`, `--ink-2` | unchanged |
| `.lede` | Serif `1.3125rem` (21px), line height 1.5, `--ink-2`, max width 42rem | `1.125rem` (18px) |
| `.eyebrow` | UI font, 700, `.8125rem` (13px)/1.2, uppercase, letter spacing `.08em`, `--teal` | unchanged |
| `.tag` | UI font, 600, `.75rem` (12px)/1, uppercase, letter spacing `.04em` | unchanged |

Headings are serif, weight 600, line height 1.2, with `text-wrap: balance`, unless overridden. Paragraphs have a bottom margin of `1em` and use `text-wrap: pretty`.

Other sizes: `2rem` `.tl-year` (1.625rem at 760px and below) and `.ed-card .y`; `1.625rem` `.glance strong`, `.block-head h2`;
`1.5rem` `.prose h2`; `1.375rem` `.exec-head h2`; `1.1875rem` `.exec-summary`; `1.125rem` `.row h3`, `.steps h3`;
`1.0625rem` `.top-change h3`; `.9375rem` `.quote blockquote.extract`; `.875rem` `.crumbs`; `.75rem` `.pair-label`, `.cmp thead th`;
smallest, `.6875rem`, `.open-flag`. Uppercase labels use `text-transform`.

## Layout, spacing and radius

There are no spacing or radius tokens. Values are literal and vary by component.

- `.wrap` is centered, with max width `--wrap` (1200px) and horizontal padding of 32px, reduced to 20px at 760px and below. All elements use border-box sizing.
- The home hero has 56px vertical padding (36px on narrow screens) and a 7fr/5fr grid with a 56px gap. Other page headers have 28px top and 32px bottom padding. Sections have 48px vertical padding (36px on narrow screens).
- Grid gaps: `.grid-2` and `.grid-3` use 24px; quote pairs, assessments, Top changes and topic grids use 16px; series, change and contact layouts use 48px or 56px on wide screens.
- Cards have 24px padding, with variants such as 20px 22px for sidebar boxes and 18px 20px for edition cards.
- Prose pages are at most 42rem wide; the contact form is at most 44rem.
- Borders are usually 1px `--rule` dividers or 2px `--ink` rules at the top or bottom of a group.

| Radius | Where |
|---|---|
| 2px | Focus state on links, buttons and summaries; focused success heading |
| 3px | Skip link, tags, chips, term chips, open flags, approval badges |
| 4px | Brand mark, buttons, timeline comparison panel, block marks, questions, significance notes, later-topic items, tabs and form fields |
| `0 4px 4px 0` | Quotations, form notices and form alerts, which have a colored left border |
| 6px | Cards, theme band, at-a-glance panel, impacts and risks cards, topic links, tables, mobile table of contents, success message |
| 8px | Contact mode tab container |
| 50% | Timeline dots, error icons, spinner |

### Responsive breakpoints

| Width | Changes |
|---|---|
| 1080px and below | Hero, series page and contact layouts become one column; topic grid becomes two columns; the change page becomes one column, and its sticky table of contents is replaced by a collapsible one |
| 900px and below | Top changes becomes one column |
| 760px and below | Narrower page padding and smaller headings; header wraps and navigation scrolls horizontally; most multi-column grids become one column; at-a-glance panel and topic grid are two columns; comparison tables become stacked rows, with each cell labeled from its `data-label` attribute |

`tests/e2e/site.spec.ts` and `tests/e2e/contact.spec.ts` check for horizontal overflow at 360px on the pages they cover.

## Components and patterns

- **Site frame** (`src/app/layout.tsx`, `src/components/SiteChrome.tsx`, `src/components/NavLinks.tsx`): skip link, a dark teal independence strip, a header with a 2px ink bottom border, the page, and a dark ink footer. The brand is a 34px teal square with a delta symbol, hidden from assistive technology, next to the text "Gov Patch Notes". The primary navigation has Series, Themes, Method and Contact; the current item has a 3px teal underline and is marked with `aria-current="page"`.
- **Breadcrumbs** (`src/components/Breadcrumbs.tsx`): a wrapping list separated by `/`; the current page is marked `aria-current="page"`.
- **Page header**: eyebrow, serif `h1` and serif lede. Edition cards on change pages sit side by side with an arrow between them; a card marked new, such as the newer edition or a baseline edition, has a 2px teal ring.
- **Links**: teal, with a 1px underline offset by `.2em`. On hover they turn dark teal and the underline becomes 2px.
- **Buttons**: `.btn` is a solid teal button with white text and a 2px teal border. `.btn.ghost` is transparent with dark teal text and a teal tint on hover. Buttons inside the theme band are white. Groups use `.btn-row`.
- **Tags** (`src/components/Tags.tsx`): Changed (ochre, `~`), Added (green, `+`) and Dropped (red, minus sign) combine color, a decorative symbol and a word, so color is not the only cue. Other tags are `neutral`, `teal` and `example` (transparent with an inset outline). Tags inside findings wrap when long.
- **Cards and lists**: `.card` uses `--surface`, a 6px radius and `--shadow-card`. Series cards gain a teal ring on hover, and their headings are underlined. Edition lists use `.rows`, starting with a 2px ink rule. The home page also has a legend card, a teal theme band and numbered steps generated with a CSS counter.
- **Edition timeline**: a vertical line with teal dots. The baseline edition has a hollow dot; an entry for earlier editions that are not yet tracked has a dashed dot and a dashed, transparent card. Gap notes have a 3px ochre left border.
- **Table of contents** (`src/components/OnThisPage.tsx`): sticky on wide screens, highlighting the current section with a teal left border. On narrow screens it is a native `details` element.
- **Executive summary** (`src/components/ExecutiveSummary.tsx`): an optional summary followed by up to three Top changes cards, each with a 4px top border colored by change type and a link to its detail. Structural findings are listed separately and are not ranked there.
- **Change blocks** (`src/components/ChangeBlocks.tsx`): a 34px colored square mark beside the heading, then findings separated by 1px rules.
- **Quotations** (`src/components/QuoteBlock.tsx`): surface background and a 4px left border. Previous-edition quotations use `--rule-strong`, newer ones teal, and dropped ones red. Added quotations get a green border through an inline style that still uses `--green`. The caption links to the source. Table extractions and chart labels use the UI font without quotation marks. Placeholder quotations are italic `--ink-2` text.
- **Impacts and risks**: a two-part card. The second part has a teal inset top line. Approved readings show a green "Approved by" badge naming the approver, and the approval date in MM/DD/YYYY format. An awaiting or absent reading shows a striped area and an ochre badge.
- **Tables**: `.cmp` tables use a surface background and uppercase headers. Coverage tables sit in a focusable, labeled `.table-scroll` region. Unreviewed coverage rows show an outlined "Open" flag.
- **Contact form** (`src/components/ContactForm.tsx`): tabs switched by click or arrow keys; the selected tab is teal. Fields have visible labels, optional hints and error text. White inputs have a `--rule-strong` border and turn red on error. Notices are ochre, error alerts are red, and the sent message is a card with a green top border.

## Motion

All motion is CSS. `package.json` has only Next.js and React as runtime dependencies.

- Transitions use `ease`: `.12s` for links, the skip link, navigation, buttons, the table of contents, the at-a-glance panel, contact tabs and form fields; `.15s` for arrows, series cards and topic links.
- On hover, `.arrow` moves 3px to the right. An active button scales to `.98`. The contact form spinner rotates continuously (`spin`, `.8s`, linear).
- At 760px and below, the arrow between edition cards rotates 90 degrees. The table of contents follows scrolling without animation.

**Reduced motion:** `@media (prefers-reduced-motion: reduce)` removes all transitions and animations with `!important`, sets `scroll-behavior: auto`, and removes the arrow and active-button transforms. A second reduced-motion block makes the spinner a static ring. There is no reduced-motion fade.

## Accessibility

- **Hit areas:** the house rule is a 44px minimum. Most standalone links, buttons, navigation items, tabs, form fields and radio labels set `min-height: 44px`. Radio buttons themselves are 22px, inside a 44px label.
- **Inputs:** text inputs, email inputs and textareas use `1.0625rem` (17px) at every width. Their focus outline is 3px `--ink` with a 1px offset.
- **Tabular numbers:** applied individually, not globally: `.num` (used for some counts, years, dates and approval dates), `.row .date`, `.glance strong` and `.quote blockquote.extract`.
- **Focus and navigation:** links, buttons and summaries have a 3px `--ink` focus outline with a 2px offset. The layout starts with a "Skip to main content" link. Anchored elements have 24px of scroll offset.
- **Screen readers:** `.sr-only` keeps text available to screen readers while hiding it visually, for example to say that a source link opens in a new tab. Decorative marks are `aria-hidden`. Contact form errors use `role="alert"`, and submission status uses a polite live region.
- **Tests:** `tests/e2e/site.spec.ts` runs axe on listed pages, checks that the page stays light when the browser prefers dark, and checks reduced motion. Its 44px test checks the height of visible links on selected pages and excludes most links inside paragraphs and blockquotes. `tests/e2e/contact.spec.ts` checks axe, contact input font sizes and the height of contact controls.

## What to avoid

- Anything the [house rules](#house-rules) exclude, agency seals and logos (use text attribution), and rendering unapproved readings. See `AGENTS.md`.
- Adding mockup links that point nowhere. Corrections, Atom feed, Report a correction and All editions were left out of the port for this reason (ROADMAP D-11).

## Known inconsistencies and undefined values

These are observations of the current code, not decisions to change it.

- Spacing, radius, type sizes, letter spacing and motion timings have no shared tokens. Some colors, listed above, are literals outside `:root`.
- Some pages and components adjust layout with inline styles, mainly margins and font sizes: `src/app/series/[series]/page.tsx`, `src/app/series/[series]/[edition]/page.tsx`, `src/components/ChangeBlocks.tsx` and `src/components/QuoteBlock.tsx`.
- Tabular numbers are not global. For example, numbers in coverage tables have no table-specific tabular-number rule.
- Not every link sets `min-height: 44px` in CSS. The base `a` rule does not, and the touch-target test excludes most links within paragraphs and blockquotes. The test checks height only.
- Focus styling changes `border-radius` to 2px on links, buttons and summaries, so a focused card-shaped link or button can have a different radius from its resting state.
- At 760px and below, the generic `h2` is 1.5rem, but `.block-head h2` keeps 1.625rem because its selector is more specific.
- `.grid-3` and `.prose-note` are defined in the stylesheet, but no TSX file under `src/` uses those class names.

## Reference

- [Refero Styles](https://styles.refero.design/) was considered; Mike chose no outside reference.
- Chosen reference: **No outside reference. The current site's scheme is the reference.** See [Captured current design system](#captured-current-design-system).

  - Mike: "I don't like either for gove patch notes.  I really like that scheme at the moment so maybe we just extract that setup and put it in the design file?" (Dec 30, 2026, relayed by Product Lead).
- Existing reference: the Gov Patch Notes approved design mockup, shown beside the app in `docs/design-shots/`. Each image has the mockup on the left and the app on the right, at 1280px and 390px widths, for [Home](docs/design-shots/home-1280.png), [Series](docs/design-shots/series-1280.png), [Change page](docs/design-shots/change-1280.png) and [Themes](docs/design-shots/themes-1280.png). That README lists the expected differences from the mockup. The original mockup file lives outside this repository.

## Captured current design system

`src/app/globals.css` is the source of truth for the complete rules. Custom properties and colors are listed above; this index records other key values with example selectors. This index describes the current implementation and does not introduce a new scale.

| Category | Values and example selectors |
|---|---|
| Font shorthands | `600 .9375rem/1 var(--font-ui)` (`.btn`); `400 1.0625rem/1.55 var(--font-serif)` (`.quote blockquote`); `600 .9375rem/1.3 var(--font-ui)` (`.mode-tab`); `400 1.0625rem/1.5 var(--font-ui)` (text and email inputs, textareas in `.field`) |
| Font weights | `100 900`, `400`, `600 700` (`@font-face`); `600` (`.more`); `700` (`h4`); `500` (`.nav a`); `800` (`.sym`); `500!important` (`.radio`) |
| Line heights | `1.2` (`h1,h2,h3,h4`); `1.3` (`h3`); `1.5` (`.lede`); `1.1` (`.hero h1`); `1.25` (`.item-top .tag`); `1` (`.field-error span`) |
| Letter spacing | `-.01em` (`h1`); `.06em` (`h4`); `0` (`.brand small`); `.08em` (`.eyebrow`); `.04em` (`.tag`) |
| Padding | `0 32px` (`.wrap`); `0 14px` (`.nav a`); `0 20px` (`.btn`); `5px 8px` (`.tag`); `48px 0` (`.section`) |
| Gaps | `24px` (`.pn`); `12px` (`.brand`); `8px` (`.btn`); `6px` (`.tag`) |
| Margins | `0` (`body`); `0 0 1em` (`p`); `0 auto` (`.wrap`); `0 0 12px` (`.eyebrow`) |
| Borders | `border` `2px solid var(--teal)` (`.btn`); `3px solid var(--teal)` (`.tl-item.base::before`); `2px dashed var(--rule-strong)` (`.tl-item.ghost::before`); `1px solid var(--rule-strong)` (`.field input[type="text"],.field input[type="email"],.field textarea`); `0` (`.mode-tab`); `border-top` `1px solid var(--rule)` (`.approved`); `2px solid var(--ink)` (`.rows`); `border-bottom` `2px solid var(--ink)` (`.site-header`); `1px solid var(--rule)` (`.hero`); `border-left` `1px solid var(--rule)` (`.glance a`); `0` (`.glance a:first-child`) |
| Shadows | `inset 0 0 0 1px #c9b07a` (`.tag.example`); `var(--shadow-card)` (`.card`); `0 0 0 2px var(--teal),0 4px 12px -2px rgb(60 55 30 / .18)` (`.series-card:hover`); `0 0 0 4px var(--bg)` (`.tl-item::before`) |
| Breakpoints and media | `@media (max-width:1080px)` (`.toc`, `.hero-grid`); `@media (max-width:760px)` (`body`, `h2`); `@media (prefers-reduced-motion:reduce)` (`.spinner`, `*,*::before,*::after`); `@media (max-width:900px)` (`.top-changes`) |
