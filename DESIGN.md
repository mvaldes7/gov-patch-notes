# DESIGN.md

The current visual system of Gov Patch Notes, a Next.js static export on Cloudflare Pages. Unless another file is named, the styles below are in [`src/app/globals.css`](src/app/globals.css). Pixel equivalents of rem values assume the default 16px browser font size. Where the code is not consistent, this document records what is there instead of normalizing it.

## House rules

House rules win over the shared UI skills. The following rules were moved here from `AGENTS.md`.

### From the UI section

- **Every UI PR applies the web-interface-guidelines and make-interfaces-feel-better skills** and says so in the PR body.
- House rules win over the skills: 44px minimum hit areas, inputs 16px or larger, sentence case, light theme only, no emojis, no paid fonts, no new motion libraries (use CSS). Exception (Mike, Dec 4, 2026: "Keep the small labels in all caps as an exception"): small UI labels (tags, eyebrows, table headers) may be styled in all caps with CSS `text-transform`; the source text stays sentence case.

### From the rules added in PR 2

- Styles are hand-written CSS in `src/app/globals.css`. No CSS framework, no motion library. Fonts are self-hosted from `public/fonts/` (free, OFL only; see `public/fonts/README.md`).
- Small labels stay in all caps as a house-rule exception (ROADMAP D-12). Use CSS `text-transform` on sentence-case source text for tags, eyebrows and table headers. Do not change this without Mike's OK.

Other content rules that affect the interface remain in [`AGENTS.md`](AGENTS.md#content-rules), including the prohibition on agency seals and logos, the executive summary requirements, and the rule that unapproved reading text is never rendered.

## Color and themes

There is one theme: light. `html` sets `color-scheme: light`, and the viewport metadata in [`src/app/layout.tsx`](src/app/layout.tsx) sets `colorScheme: "light"` and `themeColor: "#eae8de"`. There is no dark palette or theme switch. The independence strip and footer use dark backgrounds within this light theme.

Tokens in `:root` of `src/app/globals.css`:

| Token | Value | Notes |
|---|---|---|
| `--bg` | `#eae8de` | Page background; CSS comment: "parchment (SF Sweep)" |
| `--surface` | `#f5f3ec` | Cards; CSS comment: "lifted parchment for cards" |
| `--ink` | `#1b2420` | Main text, strong dividers, footer background, focus outline |
| `--ink-2` | `#46504c` | Secondary text |
| `--ink-3` | `#5a635f` | Used for ghost timeline years and input placeholders |
| `--rule` | `#c8c5b4` | Light dividers |
| `--rule-strong` | `#a9a692` | Stronger borders, form field borders |
| `--teal` | `#005e5a` | Links, primary buttons, theme band; CSS comment: "SF Sweep teal" |
| `--teal-dark` | `#00423f` | Hover color, independence strip |
| `--teal-tint` | `#d2e2dc` | Tinted highlights and comparison panels |
| `--ochre` | `#7a4f10` | CSS comment: "one muted warm accent"; Changed top borders and gap notes |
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

From `src/app/globals.css`, [`public/fonts/README.md`](public/fonts/README.md) and [`src/app/layout.tsx`](src/app/layout.tsx):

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

Other sizes in use:

- Edition years: `2rem` (32px); timeline years become `1.625rem` (26px) at 760px and below.
- At-a-glance counts and change block headings: `1.625rem` (26px).
- Executive summary: heading `1.375rem` (22px), summary text serif `1.1875rem` (19px)/1.5, Top changes item headings `1.0625rem` (17px).
- Prose `h2` and contact panel `h2`: `1.5rem` (24px). Series card headings: `1.25rem` (20px).
- List row, step and structural group headings: `1.125rem` (18px).
- Quotations: serif `1.0625rem` (17px)/1.55. Table and chart extracts inside quotations: UI font 500, `.9375rem` (15px)/1.5.
- Navigation, buttons, secondary descriptions and tables: mostly `.9375rem` (15px). Mobile navigation is `.875rem` (14px).
- Breadcrumbs, dates and caveats: `.875rem` (14px). Citations, captions and smaller labels: `.8125rem` (13px). Paired-quote labels, kind labels, edition card labels and table headers: `.75rem` (12px).
- The smallest defined size is the coverage table's "Open" flag, `.open-flag`, at `.6875rem` (11px).
- Uppercase styling is applied with CSS to `h4`, eyebrows, tags, footer headings, sidebar headings, edition card labels, the table of contents heading, paired-quote labels, open flags, kind labels, table headers and contact aside headings. Their letter spacing varies: `.04em`, `.06em`, `.07em` or `.08em`.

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

- Transitions last `.12s` with `ease` for links, the skip link, navigation, buttons, the table of contents, the at-a-glance panel, contact tabs and form fields.
- Transitions last `.15s` with `ease` for arrows, series cards and topic links.
- On hover, an `.arrow` moves 3px to the right. An active button scales to `.98`.
- The contact form spinner rotates continuously (`spin`, `.8s`, linear).
- At 760px and below, the arrow between edition cards is rotated 90 degrees. This is a layout transform.
- The table of contents follows scrolling without animation.

**Reduced motion:** `@media (prefers-reduced-motion: reduce)` removes all transitions and animations with `!important`, sets `scroll-behavior: auto`, and removes the arrow and active-button transforms. A second reduced-motion block makes the spinner a static ring. There is no reduced-motion fade.

## Accessibility

- **Hit areas:** the house rule is a 44px minimum. Most standalone links, buttons, navigation items, tabs, form fields and radio labels set `min-height: 44px`. Radio buttons themselves are 22px, inside a 44px label.
- **Inputs:** text inputs, email inputs and textareas use `1.0625rem` (17px) at every width. Their focus outline is 3px `--ink` with a 1px offset.
- **Tabular numbers:** applied individually, not globally: `.num` (used for some counts, years, dates and approval dates), `.row .date`, `.glance strong` and `.quote blockquote.extract`.
- **Focus and navigation:** links, buttons and summaries have a 3px `--ink` focus outline with a 2px offset. The layout starts with a "Skip to main content" link. Anchored elements have 24px of scroll offset.
- **Screen readers:** `.sr-only` keeps text available to screen readers while hiding it visually, for example to say that a source link opens in a new tab. Decorative marks are `aria-hidden`. Contact form errors use `role="alert"`, and submission status uses a polite live region.
- **Tests:** `tests/e2e/site.spec.ts` runs axe on listed pages, checks that the page stays light when the browser prefers dark, and checks reduced motion. Its 44px test checks the height of visible links on selected pages and excludes most links inside paragraphs and blockquotes. `tests/e2e/contact.spec.ts` checks axe, contact input font sizes and the height of contact controls.

## What to avoid

- Anything the [house rules](#house-rules) above exclude.
- Changing the all-caps small-label styling without Mike's OK, or writing the source text of those labels in capitals.
- Agency seals or logos. Use text attribution only (`AGENTS.md`, Content rules).
- Rendering an unapproved reading or bundling its text (`AGENTS.md`, Content rules).
- Adding mockup links that point nowhere. Corrections, Atom feed, Report a correction and All editions were left out of the port because their mockup links went nowhere (ROADMAP D-11).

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
- Existing reference: the Gov Patch Notes approved design mockup, shown beside the app in [`docs/design-shots/`](docs/design-shots/README.md). Each image has the mockup on the left and the app on the right, at 1280px and 390px widths, for [Home](docs/design-shots/home-1280.png), [Series](docs/design-shots/series-1280.png), [Change page](docs/design-shots/change-1280.png) and [Themes](docs/design-shots/themes-1280.png). That README lists the expected differences from the mockup. The original mockup file lives outside this repository.

## Captured current design system

This section records the current visual system as the reference for future work. Values were extracted from `src/app/globals.css` and, where noted, component styles. They describe the current implementation and do not introduce a new scale. Update this section when the stylesheet changes.

### Custom properties

| Selector and condition | Property | Value |
|---|---|---|
| `:root` | `--bg` | `#eae8de` |
| `:root` | `--surface` | `#f5f3ec` |
| `:root` | `--ink` | `#1b2420` |
| `:root` | `--ink-2` | `#46504c` |
| `:root` | `--ink-3` | `#5a635f` |
| `:root` | `--rule` | `#c8c5b4` |
| `:root` | `--rule-strong` | `#a9a692` |
| `:root` | `--teal` | `#005e5a` |
| `:root` | `--teal-dark` | `#00423f` |
| `:root` | `--teal-tint` | `#d2e2dc` |
| `:root` | `--ochre` | `#7a4f10` |
| `:root` | `--ochre-tint` | `#eddcb8` |
| `:root` | `--red` | `#8a2b24` |
| `:root` | `--red-tint` | `#f1d9d3` |
| `:root` | `--green` | `#2a5a2c` |
| `:root` | `--green-tint` | `#d9e7d0` |
| `:root` | `--font-ui` | `"Public Sans","Segoe UI",system-ui,-apple-system,sans-serif` |
| `:root` | `--font-serif` | `"Source Serif","Source Serif 4","Source Serif Pro",Georgia,serif` |
| `:root` | `--shadow-card` | `0 0 0 1px rgb(60 55 30 / .10),0 1px 2px -1px rgb(60 55 30 / .10),0 2px 4px 0 rgb(60 55 30 / .05)` |
| `:root` | `--wrap` | `1200px` |
| `html` | `color-scheme` | `light` |

### Colors written directly in rules

| Value | Selectors and properties |
|---|---|
| `rgb(0 94 90 / .15)` | `body` `-webkit-tap-highlight-color` |
| `#fff` | `.skip` `color`, `.skip:focus` `color`, `.indep` `color`, `.indep a` `color`, `.brand-mark` `color`, `.btn` `color`, `.btn:hover` `color`, `.theme-band` `color`, `.theme-band h2,.theme-band h3` `color`, `.theme-band .btn` `background`, `.theme-band .btn` `border-color`, `.chips li` `color`, `.site-footer a` `color`, `.site-footer .brand` `color`, `.mode-tab[aria-selected="true"]` `color`, `.mode-tab[aria-selected="true"]:hover` `color`, `.field input[type="text"],.field input[type="email"],.field textarea` `background`, `.field-error span` `color`, `.spinner` `border-top-color`, `@media (prefers-reduced-motion:reduce) > .spinner` `border-right-color` |
| `transparent` | `.nav a` `border-bottom`, `.btn.ghost` `background`, `.tag.example` `background`, `.tl-item.ghost .card` `background`, `.toc a` `border-left`, `.open-flag` `background`, `.ir-part .quote` `background`, `.mode-tab` `background` |
| `#5c3a07` | `.tag.changed` `color`, `.block.changed .block-mark` `color`, `.badge.wait` `color` |
| `rgb(27 36 32 / .08)` | `.tag.neutral` `background` |
| `#c9b07a` | `.tag.example` `box-shadow` |
| `rgb(60 55 30 / .18)` | `.series-card:hover` `box-shadow`, `.mode-tab[aria-selected="true"]` `box-shadow` |
| `rgb(27 36 32 / .03)` | `.legend-head` `background` |
| `#bfe0d9` | `.theme-band .eyebrow` `color` |
| `#e6f2ef` | `.theme-band p` `color` |
| `rgb(255 255 255 / .14)` | `.chips li` `background` |
| `#d9dcd6` | `.site-footer` `color` |
| `#b9beb6` | `.site-footer .foot-h` `color`, `.site-footer .fine` `color` |
| `#3a4540` | `.site-footer .fine` `border-top` |
| `rgb(27 36 32 / .05)` | `.question` `background`, `.mode-tab:hover` `background` |
| `#eff0e6` | `.ir-part+.ir-part` `background` |
| `#eceadf` | `.ir.pending .ir-part+.ir-part` `background` |
| `#e6e3d6` | `.ir.pending .ir-part+.ir-part` `background` |
| `rgb(27 36 32 / .04)` | `.cmp thead th` `background` |
| `#3e2806` | `.form-notice` `color` |
| `rgb(255 255 255 / .4)` | `.spinner` `border`, `@media (prefers-reduced-motion:reduce) > .spinner` `border-top-color` |

### Font families and loaded fonts

```css
@font-face { font-family:"Public Sans"; src:url(/fonts/PublicSans-var.woff) format("woff"); font-weight:100 900; font-display:swap; }
@font-face { font-family:"Source Serif"; src:url(/fonts/SourceSerif-400.woff) format("woff"); font-weight:400; font-style:normal; font-display:swap; }
@font-face { font-family:"Source Serif"; src:url(/fonts/SourceSerif-600.woff) format("woff"); font-weight:600 700; font-style:normal; font-display:swap; }
@font-face { font-family:"Source Serif"; src:url(/fonts/SourceSerif-400i.woff) format("woff"); font-weight:400; font-style:italic; font-display:swap; }
```

### Font family declarations

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `font-family` | `"Public Sans"` | `@font-face` |
| `font-family` | `"Source Serif"` | `@font-face` |
| `font-family` | `var(--font-serif)` | `h1,h2,h3,h4`, `.lede` |
| `font-family` | `var(--font-ui)` | `h4`, `.side-box h3`, `.contact-aside h2` |

### Type sizes and font shorthands

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `font` | `400 1.0625rem/1.6 var(--font-ui)` | `body` |
| `font-size` | `2.625rem` | `h1` |
| `font-size` | `1.75rem` | `h2`, `.cp-arrow` |
| `font-size` | `1.25rem` | `h3`, `.brand`, `.series-card h2`, `.form-sent h3` |
| `font-size` | `.8125rem` | `h4`, `.indep`, `.chips li`, `.site-footer .fine`, `.side-box h3`, `.quote figcaption`, `.coverage-table .sub-topic`, `.approved`, `.badge.wait`, `.pn a small`, `.topic-grid small`, `.side-box .chips li`, `.contact-aside h2` |
| `font` | `700 1.0625rem/1 var(--font-ui)` | `.brand-mark` |
| `font-size` | `.75rem` | `.brand small`, `.ed-card .k`, `.field-error span` |
| `font-size` | `.9375rem` | `.nav a`, `.more`, `.series-card .desc`, `.legend-head strong`, `.legend li`, `.row p`, `.steps p`, `.site-footer`, `.facts`, `.side-box li`, `.tl-sub`, `.tl-links`, `.tl-compare p`, `.gap-note`, `.toc`, `.block-head .sub`, `.question`, `.assessment p`, `.change-note`, `.significance`, `.group-sub`, `.pending-note`, `.source-box ul`, `table.cmp`, `.cmp caption`, `.later li`, `.top-change p`, `.top-change .go`, `.form-notice`, `.field label,.radio-group legend`, `.field-error`, `.form-status`, `.issue-link` |
| `font-size` | `.875rem` | `.crumbs`, `.series-card .pub`, `.row .date`, `.ed-card p`, `.ed-card a`, `.glance span`, `.example-note`, `.caveat`, `.numeric-note`, `.reviewer-note`, `@media (max-width:760px) > .nav a`, `.field-hint` |
| `font` | `700 .8125rem/1.2 var(--font-ui)` | `.eyebrow`, `.site-footer .foot-h` |
| `font-size` | `1.3125rem` | `.lede` |
| `font` | `600 .9375rem/1 var(--font-ui)` | `.btn`, `.term-chips li` |
| `font` | `600 .75rem/1 var(--font-ui)` | `.tag` |
| `font-size` | `.9em` | `.sym` |
| `font-size` | `3.125rem` | `.hero h1` |
| `font-size` | `1.125rem` | `.row h3`, `.steps h3`, `.group-head`, `@media (max-width:760px) > .lede` |
| `font` | `700 .8125rem/1 var(--font-ui)` | `.steps li::before`, `.toc h2` |
| `font` | `600 2rem/1 var(--font-serif)` | `.tl-year` |
| `font` | `600 2rem/1.1 var(--font-serif)` | `.ed-card .y` |
| `font` | `600 1.625rem/1 var(--font-serif)` | `.glance strong` |
| `font-size` | `1.625rem` | `.block-head h2`, `@media (max-width:760px) > .tl-year` |
| `font` | `800 1.125rem/1 var(--font-ui)` | `.block-mark` |
| `font` | `400 1.0625rem/1.55 var(--font-serif)` | `.quote blockquote` |
| `font` | `500 .9375rem/1.5 var(--font-ui)` | `.quote blockquote.extract` |
| `font` | `700 .75rem/1 var(--font-ui)` | `.pair-label`, `.kind`, `.cmp thead th` |
| `font` | `700 .6875rem/1 var(--font-ui)` | `.open-flag` |
| `font-size` | `1rem` | `.ir-part .reading`, `@media (max-width:760px) > body` |
| `font-size` | `1.0625rem` | `.source-box h3`, `.top-change h3` |
| `font-size` | `2rem` | `@media (max-width:760px) > h1,.hero h1` |
| `font-size` | `1.5rem` | `@media (max-width:760px) > h2`, `.prose h2`, `.mode-panel h2` |
| `font-size` | `1.375rem` | `.exec-head h2` |
| `font` | `400 1.1875rem/1.5 var(--font-serif)` | `.exec-summary` |
| `font` | `600 .9375rem/1.3 var(--font-ui)` | `.mode-tab` |
| `font` | `400 1.0625rem/1.5 var(--font-ui)` | `.field input[type="text"],.field input[type="email"],.field textarea` |

### Font weights, line heights and text treatment

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `font-weight` | `100 900` | `@font-face` |
| `font-weight` | `400` | `@font-face`, `.coverage-table .sub-topic`, `.field .opt` |
| `font-style` | `normal` | `@font-face` |
| `font-weight` | `600 700` | `@font-face` |
| `font-style` | `italic` | `@font-face`, `.quote blockquote.ph` |
| `font-weight` | `600` | `h1,h2,h3,h4`, `.crumbs [aria-current]`, `.more`, `.chips li`, `.ed-card a`, `.quote figcaption a`, `.pn a`, `.topic-grid a`, `.cmp caption`, `.top-change .go`, `.field label,.radio-group legend`, `.field-error` |
| `line-height` | `1.2` | `h1,h2,h3,h4`, `.brand small` |
| `text-wrap` | `balance` | `h1,h2,h3,h4` |
| `letter-spacing` | `-.01em` | `h1`, `.brand` |
| `line-height` | `1.3` | `h3`, `.series-card h2` |
| `letter-spacing` | `.06em` | `h4`, `.site-footer .foot-h`, `.side-box h3`, `.open-flag`, `.kind`, `.contact-aside h2` |
| `text-transform` | `uppercase` | `h4`, `.eyebrow`, `.tag`, `.site-footer .foot-h`, `.side-box h3`, `.ed-card .k`, `.toc h2`, `.pair-label`, `.open-flag`, `.kind`, `.cmp thead th`, `.contact-aside h2` |
| `font-weight` | `700` | `h4`, `.brand`, `.nav a[aria-current="page"]`, `.facts dt`, `.ed-card .k`, `.toc a[aria-current="true"]`, `.approved .badge`, `.badge.wait`, `.cmp tbody th`, `@media (max-width:760px) > .cmp td::before`, `.toc-mobile summary`, `.form-alert-title` |
| `text-wrap` | `pretty` | `p`, `.series-note` |
| `text-decoration-thickness` | `1px` | `a` |
| `text-underline-offset` | `.2em` | `a`, `.series-card:hover h3,.series-card:hover h2`, `.radio:hover span` |
| `text-decoration-thickness` | `2px` | `a:hover`, `.series-card:hover h3,.series-card:hover h2`, `.row h3 a:hover` |
| `font-variant-numeric` | `tabular-nums` | `.num`, `.row .date`, `.glance strong`, `.quote blockquote.extract` |
| `text-decoration` | `none` | `.brand`, `.brand:hover`, `.nav a`, `.btn`, `.btn:hover`, `.series-card`, `.series-card:hover`, `.row h3 a`, `.glance a`, `.toc a`, `.pn a`, `.topic-grid a`, `.toc-mobile a` |
| `font-weight` | `500` | `.brand small`, `.nav a`, `.pn a small`, `.topic-grid small`, `.field .req` |
| `letter-spacing` | `0` | `.brand small` |
| `letter-spacing` | `.08em` | `.eyebrow`, `.steps li::before`, `.ed-card .k`, `.toc h2`, `.pair-label` |
| `line-height` | `1.5` | `.lede` |
| `letter-spacing` | `.04em` | `.tag` |
| `font-weight` | `800` | `.sym` |
| `text-decoration` | `underline` | `.series-card:hover h3,.series-card:hover h2`, `.row h3 a:hover`, `.radio:hover span` |
| `text-decoration-color` | `var(--teal)` | `.series-card:hover h3,.series-card:hover h2` |
| `line-height` | `1.1` | `.hero h1` |
| `line-height` | `1.25` | `.item-top .tag` |
| `letter-spacing` | `.07em` | `.cmp thead th` |
| `line-height` | `1` | `.field-error span` |
| `font-weight` | `500!important` | `.radio` |

### Spacing

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `margin` | `0` | `body`, `h1,h2,h3,h4`, `ul,ol`, `.section-head p`, `.series-card .pub`, `.series-card .desc`, `.steps p`, `.site-footer li`, `.facts`, `.facts dd`, `.timeline`, `.tl-compare p`, `.ed-card p`, `.block-head .sub`, `.quote`, `.quote blockquote`, `.assessment p`, `.side-box .chips`, `.top-change p`, `.radio input`, `.form-alert ul` |
| `margin` | `0 0 1em` | `p`, `.prose ul` |
| `padding` | `0` | `ul,ol`, `.legend`, `.field label,.radio-group legend`, `.radio-group`, `.hp` |
| `padding` | `10px 16px` | `.skip` |
| `margin` | `0 auto` | `.wrap` |
| `padding` | `0 32px` | `.wrap` |
| `gap` | `0 8px` | `.indep .wrap` |
| `gap` | `24px` | `.site-header .wrap`, `.section-head`, `.grid-2`, `.grid-3`, `.row`, `.pn` |
| `gap` | `12px` | `.brand`, `.btn-row`, `.series-card`, `.legend-head`, `.radio` |
| `gap` | `4px` | `.nav`, `.mode-tabs` |
| `padding` | `0 14px` | `.nav a` |
| `padding` | `8px 0 0` | `.crumbs` |
| `gap` | `4px 0` | `.crumbs ol` |
| `margin` | `0 10px` | `.crumbs li+li::before` |
| `padding` | `28px 0 32px` | `.page-head` |
| `margin` | `0 0 12px` | `.eyebrow`, `.pending-note` |
| `margin-top` | `16px` | `.lede`, `.pair`, `.ir`, `.top-changes` |
| `gap` | `8px` | `.btn`, `.series-meta`, `.chips`, `.term-chips`, `@media (max-width:760px) > .row`, `@media (max-width:760px) > .section-head` |
| `padding` | `0 20px` | `.btn`, `@media (max-width:760px) > .wrap` |
| `margin-top` | `28px` | `.btn-row`, `.cp-meta`, `.exec` |
| `gap` | `6px` | `.tag`, `.glance a`, `.approved .badge`, `.badge.wait`, `@media (max-width:760px) > .legend li` |
| `padding` | `5px 8px` | `.tag` |
| `padding` | `48px 0` | `.section` |
| `margin-bottom` | `24px` | `.section-head`, `.tl-item`, `.mode-tabs` |
| `padding` | `24px` | `.card`, `.form-sent` |
| `margin-top` | `auto` | `.series-meta`, `.top-change .go` |
| `padding-top` | `16px` | `.series-meta`, `.steps li` |
| `padding` | `56px 0 56px` | `.hero` |
| `gap` | `56px` | `.hero-grid`, `.page-grid`, `.cp-layout` |
| `padding` | `14px 20px` | `.legend-head`, `.legend li` |
| `gap` | `16px` | `.legend li`, `.pair`, `.assessments`, `.topic-grid`, `.top-changes` |
| `padding` | `36px 40px` | `.theme-band` |
| `gap` | `32px` | `.theme-band`, `.steps`, `.source-box`, `@media (max-width:1080px) > .page-grid`, `@media (max-width:1080px) > .contact-layout` |
| `margin` | `12px 0 0` | `.theme-band p`, `.caveat` |
| `margin-top` | `18px` | `.chips`, `.tl-compare` |
| `padding` | `5px 10px` | `.chips li`, `.side-box .chips li` |
| `padding` | `18px 0` | `.row` |
| `margin` | `4px 0 0` | `.row p` |
| `margin-bottom` | `12px` | `.steps li::before`, `.site-footer .foot-h`, `.site-footer .brand`, `.toc h2`, `.ir-part h4` |
| `margin-bottom` | `8px` | `.steps h3`, `.block-head`, `.item h3`, `.source-box h3`, `.mode-panel h2`, `.form-sent h3` |
| `margin-top` | `24px` | `.site-footer` |
| `padding` | `48px 0 40px` | `.site-footer` |
| `gap` | `48px` | `.foot-grid`, `.contact-layout` |
| `margin-top` | `32px` | `.site-footer .fine`, `.pn` |
| `padding-top` | `20px` | `.site-footer .fine`, `.group-head`, `.pn` |
| `padding` | `40px 0 56px` | `.page-grid` |
| `gap` | `10px 20px` | `.facts` |
| `padding` | `20px 22px` | `.side-box`, `.ir-part` |
| `margin-top` | `20px` | `.side-box+.side-box`, `.glance` |
| `margin-bottom` | `14px` | `.side-box h3`, `.contact-aside h2` |
| `padding` | `4px 0` | `.side-box li` |
| `margin-top` | `-6px` | `.side-box li small` |
| `padding-bottom` | `6px` | `.side-box li small` |
| `padding-top` | `0` | `.side-box li:first-child` |
| `padding` | `0 0 0 36px` | `.timeline` |
| `gap` | `6px 14px` | `.tl-head` |
| `margin-bottom` | `6px` | `.tl-head`, `.prose li`, `.field label,.radio-group legend` |
| `gap` | `0 20px` | `.tl-links`, `.field-pair` |
| `margin` | `10px 0 0` | `.tl-links`, `.numeric-note`, `.reviewer-note`, `.exec-summary` |
| `gap` | `.3em` | `.tl-links a`, `.ed-card a`, `.quote figcaption a` |
| `padding` | `16px 18px` | `.tl-compare`, `.topic-grid a` |
| `gap` | `12px 20px` | `.tl-compare` |
| `margin-bottom` | `0` | `.tl-item.ghost`, `.form-alert p:last-child` |
| `margin` | `0 0 24px` | `.gap-note`, `.form-notice` |
| `padding` | `12px 0 12px 16px` | `.gap-note` |
| `gap` | `20px` | `.cp-meta`, `.topic-grid a` |
| `padding` | `18px 20px` | `.ed-card` |
| `margin` | `4px 0 2px` | `.ed-card .y` |
| `padding` | `14px 18px` | `.glance a`, `.quote`, `.cmp th,.cmp td`, `.form-alert` |
| `margin` | `20px 0 0` | `.example-note` |
| `padding` | `40px 0 64px` | `.cp-layout` |
| `padding` | `0 0 0 14px` | `.toc a` |
| `margin-left` | `-2px` | `.toc a` |
| `padding` | `0 0 56px` | `.block` |
| `gap` | `14px` | `.block-head` |
| `padding-bottom` | `14px` | `.block-head` |
| `padding` | `28px 0` | `.item` |
| `gap` | `8px 10px` | `.item-top` |
| `margin-bottom` | `10px` | `.item-top`, `.pair-label`, `@media (max-width:760px) > .facts dd` |
| `margin-top` | `.25em` | `.summary-line + .summary-line` |
| `margin-top` | `10px` | `.quote figcaption` |
| `gap` | `4px 14px` | `.quote figcaption` |
| `margin` | `4px 0 14px` | `.term-chips` |
| `padding` | `7px 10px` | `.term-chips li` |
| `margin` | `16px 0 0` | `.question`, `.significance` |
| `padding` | `12px 16px` | `.question`, `.significance`, `.form-notice` |
| `margin-top` | `14px` | `.assessments` |
| `margin` | `14px 0 0` | `.change-note` |
| `margin-top` | `8px` | `.structural-group`, `.form-actions`, `.form-sent .btn-row` |
| `margin` | `28px 0 6px` | `.group-head` |
| `margin` | `0 0 4px` | `.group-sub` |
| `margin-left` | `8px` | `.open-flag` |
| `padding` | `4px 6px` | `.open-flag` |
| `gap` | `10px` | `.ir-part h4`, `.later`, `.top-change` |
| `padding` | `0 0 0 16px` | `.ir-part .quote` |
| `margin` | `0 0 14px` | `.ir-part .reading` |
| `gap` | `6px 10px` | `.approved` |
| `padding-top` | `12px` | `.approved` |
| `padding` | `5px 9px` | `.approved .badge`, `.badge.wait` |
| `padding` | `24px 28px` | `.source-box` |
| `padding` | `10px 0` | `.source-box li a` |
| `gap` | `2px` | `.pn a` |
| `padding` | `0 0 12px` | `.cmp caption` |
| `padding` | `9px 14px` | `.later li` |
| `gap` | `36px` | `@media (max-width:1080px) > .hero-grid` |
| `gap` | `0` | `@media (max-width:1080px) > .cp-layout`, `@media (max-width:760px) > .site-header .wrap`, `@media (max-width:760px) > .nav` |
| `padding-top` | `8px` | `@media (max-width:760px) > .site-header .wrap` |
| `padding-bottom` | `0` | `@media (max-width:760px) > .site-header .wrap` |
| `margin` | `0 -8px` | `@media (max-width:760px) > .nav` |
| `padding` | `0 20px 0 12px` | `@media (max-width:760px) > .nav` |
| `padding` | `0 8px` | `@media (max-width:760px) > .nav a` |
| `padding` | `36px 0` | `@media (max-width:760px) > .hero`, `@media (max-width:760px) > .section` |
| `padding` | `28px 22px` | `@media (max-width:760px) > .theme-band` |
| `gap` | `28px` | `@media (max-width:760px) > .foot-grid` |
| `gap` | `2px 0` | `@media (max-width:760px) > .facts` |
| `padding` | `4px 16px` | `@media (max-width:760px) > .cmp td,.cmp th` |
| `padding-top` | `14px` | `@media (max-width:760px) > .cmp tbody th` |
| `padding-bottom` | `12px` | `@media (max-width:760px) > .cmp tbody tr` |
| `margin` | `0 0 28px` | `.toc-mobile` |
| `padding` | `0 16px` | `.toc-mobile summary` |
| `padding` | `0 16px 8px` | `.toc-mobile ol` |
| `gap` | `6px 12px` | `.exec-head` |
| `padding` | `18px 20px 8px` | `.top-change` |
| `gap` | `.4em` | `.top-change .go` |
| `padding` | `32px 0 64px` | `.prose` |
| `margin` | `36px 0 10px` | `.prose h2` |
| `padding-left` | `20px` | `.prose ul`, `.form-alert ul` |
| `margin` | `24px 0 0` | `.prose-note`, `.issue-link` |
| `padding` | `36px 0 64px` | `.contact-layout` |
| `padding` | `4px` | `.mode-tabs` |
| `padding` | `8px 16px` | `.mode-tab` |
| `margin-bottom` | `20px` | `.panel-intro` |
| `margin` | `0 0 22px` | `.field`, `.form-alert` |
| `margin` | `6px 0 0` | `.field-hint`, `.field-error` |
| `padding` | `9px 12px` | `.field input[type="text"],.field input[type="email"],.field textarea` |
| `margin-right` | `4px` | `.field-error span` |
| `margin` | `0!important` | `.radio` |
| `margin` | `-1px` | `.hp` |
| `margin` | `0 0 6px` | `.form-alert-title` |
| `padding-top` | `28px` | `@media (max-width:760px) > .contact-layout` |

### Radii

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `border-radius` | `2px` | `a:focus-visible,button:focus-visible,summary:focus-visible`, `.form-sent h3:focus-visible` |
| `border-radius` | `3px` | `.skip`, `.tag`, `.chips li`, `.term-chips li`, `.open-flag`, `.approved .badge`, `.badge.wait` |
| `border-radius` | `4px` | `.brand-mark`, `.btn`, `.tl-compare`, `.block-mark`, `.question`, `.significance`, `.later li`, `.mode-tab`, `.mode-panel:focus-visible`, `.field input[type="text"],.field input[type="email"],.field textarea`, `.radio` |
| `border-radius` | `6px` | `.card`, `.theme-band`, `.glance`, `.ir`, `.topic-grid a`, `table.cmp`, `.toc-mobile`, `.form-sent` |
| `border-radius` | `50%` | `.tl-item::before`, `.field-error span`, `.spinner` |
| `border-radius` | `0 4px 4px 0` | `.quote`, `.form-notice`, `.form-alert` |
| `border-radius` | `8px` | `.mode-tabs` |

### Borders and outlines

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `outline` | `3px solid var(--ink)` | `a:focus-visible,button:focus-visible,summary:focus-visible`, `.table-scroll:focus-visible`, `.mode-tab:focus-visible`, `.mode-panel:focus-visible`, `.field input:focus-visible,.field textarea:focus-visible`, `.radio input:focus-visible`, `.form-alert:focus-visible`, `.form-sent h3:focus-visible` |
| `outline-offset` | `2px` | `a:focus-visible,button:focus-visible,summary:focus-visible`, `.table-scroll:focus-visible`, `.mode-tab:focus-visible`, `.radio input:focus-visible`, `.form-alert:focus-visible` |
| `border-bottom` | `2px solid var(--ink)` | `.site-header`, `.block-head`, `.cmp thead th` |
| `border-bottom` | `3px solid transparent` | `.nav a` |
| `border-bottom-color` | `var(--rule-strong)` | `.nav a:hover` |
| `border-bottom-color` | `var(--teal)` | `.nav a[aria-current="page"]` |
| `border-bottom` | `1px solid var(--rule)` | `.page-head`, `.section`, `.hero`, `.legend-head`, `.legend li`, `.row`, `.item`, `.cmp th,.cmp td`, `@media (max-width:760px) > .cmp tbody tr` |
| `border` | `2px solid var(--teal)` | `.btn` |
| `border-color` | `var(--teal-dark)` | `.btn:hover` |
| `border-bottom` | `0` | `.section:last-of-type`, `.legend li:last-child`, `.item:last-child`, `.cmp tr:last-child td,.cmp tr:last-child th`, `@media (max-width:760px) > .cmp td,.cmp th` |
| `border-top` | `1px solid var(--rule)` | `.series-meta`, `.side-box li`, `.approved`, `.source-box li`, `@media (max-width:760px) > .glance a:nth-child(n+3)`, `@media (max-width:760px) > .ir-part+.ir-part`, `.toc-mobile a` |
| `border-color` | `#fff` | `.theme-band .btn` |
| `border-color` | `var(--teal-tint)` | `.theme-band .btn:hover` |
| `border-top` | `2px solid var(--ink)` | `.rows`, `.steps li`, `.pn` |
| `border-top` | `1px solid #3a4540` | `.site-footer .fine` |
| `border-top` | `0` | `.side-box li:first-child`, `.source-box li:first-child`, `.side-box .chips li` |
| `border` | `3px solid var(--teal)` | `.tl-item.base::before` |
| `border` | `2px dashed var(--rule-strong)` | `.tl-item.ghost::before` |
| `border` | `1px dashed var(--rule-strong)` | `.tl-item.ghost .card` |
| `border-left` | `3px solid var(--ochre)` | `.gap-note` |
| `border` | `1px solid var(--rule-strong)` | `.glance`, `.field input[type="text"],.field input[type="email"],.field textarea` |
| `border-left` | `1px solid var(--rule)` | `.glance a`, `.ir-part+.ir-part` |
| `border-left` | `0` | `.glance a:first-child`, `@media (max-width:760px) > .glance a:nth-child(3)`, `@media (max-width:760px) > .ir-part+.ir-part` |
| `border-left` | `2px solid var(--rule)` | `.toc ol` |
| `border-left` | `2px solid transparent` | `.toc a` |
| `border-left-color` | `var(--rule-strong)` | `.toc a:hover`, `.pair .quote.prev` |
| `border-left-color` | `var(--teal)` | `.toc a[aria-current="true"]`, `.pair .quote.next` |
| `border-left` | `4px solid var(--rule-strong)` | `.quote` |
| `border-left-color` | `var(--red)` | `.quote.drop-q` |
| `border-top` | `2px solid var(--rule)` | `.group-head` |
| `border-left` | `3px solid var(--teal)` | `.ir-part .quote` |
| `border-collapse` | `collapse` | `table.cmp` |
| `border-top` | `4px solid var(--rule-strong)` | `.top-change` |
| `border-top-color` | `var(--ochre)` | `.top-change.changed` |
| `border-top-color` | `var(--green)` | `.top-change.added` |
| `border-top-color` | `var(--red)` | `.top-change.dropped` |
| `border` | `0` | `.mode-tab`, `.radio-group`, `.hp` |
| `outline-offset` | `4px` | `.mode-panel:focus-visible`, `.form-sent h3:focus-visible` |
| `border-left` | `4px solid var(--ochre)` | `.form-notice` |
| `outline-offset` | `1px` | `.field input:focus-visible,.field textarea:focus-visible` |
| `border-color` | `var(--ink)` | `.field input:focus-visible,.field textarea:focus-visible` |
| `border-color` | `var(--red)` | `.field.has-error input,.field.has-error textarea` |
| `border-left` | `4px solid var(--red)` | `.form-alert` |
| `border` | `2px solid rgb(255 255 255 / .4)` | `.spinner` |
| `border-top-color` | `#fff` | `.spinner` |
| `border-top` | `4px solid var(--green)` | `.form-sent` |
| `outline` | `none` | `.form-sent h3:focus` |
| `border-top-color` | `rgb(255 255 255 / .4)` | `@media (prefers-reduced-motion:reduce) > .spinner` |
| `border-right-color` | `#fff` | `@media (prefers-reduced-motion:reduce) > .spinner` |

### Shadows and other effects

| Property | Value | Selectors (conditions precede the selector) |
|---|---|---|
| `box-shadow` | `inset 0 0 0 1px #c9b07a` | `.tag.example` |
| `box-shadow` | `var(--shadow-card)` | `.card`, `.ir`, `.topic-grid a`, `table.cmp`, `.toc-mobile`, `.mode-tabs`, `.form-sent` |
| `box-shadow` | `0 0 0 2px var(--teal),0 4px 12px -2px rgb(60 55 30 / .18)` | `.series-card:hover` |
| `box-shadow` | `0 0 0 4px var(--bg)` | `.tl-item::before` |
| `box-shadow` | `none` | `.tl-item.ghost .card` |
| `box-shadow` | `0 0 0 2px var(--teal)` | `.ed-card.new`, `.topic-grid a:hover` |
| `box-shadow` | `inset 0 0 0 1px var(--rule-strong)` | `.open-flag`, `.later li` |
| `box-shadow` | `inset 0 3px 0 var(--teal)` | `.ir-part+.ir-part` |
| `box-shadow` | `0 1px 2px rgb(60 55 30 / .18)` | `.mode-tab[aria-selected="true"]` |
| `opacity` | `1` | `.field input::placeholder,.field textarea::placeholder` |
| `box-shadow` | `inset 0 0 0 1px var(--red)` | `.field.has-error input,.field.has-error textarea` |
| `opacity` | `.85` | `.btn[aria-disabled="true"]` |

### Breakpoints and other conditional rules

| Condition or at-rule | Blocks |
|---|---|
| `@media (max-width:1080px)` | 2 |
| `@media (max-width:760px)` | 2 |
| `@media (prefers-reduced-motion:reduce)` | 2 |
| `@media (max-width:900px)` | 1 |
| `@keyframes spin` | 1 |

### Inline component styles

| Source | Inline style |
|---|---|
| `src/app/series/[series]/[edition]/page.tsx`, line 100 | `{ gridTemplateColumns: "minmax(0, 28rem)" }` |
| `src/app/series/[series]/[edition]/page.tsx`, line 152 | `{ borderBottom: 0, paddingBottom: 0 }` |
| `src/app/series/[series]/[edition]/page.tsx`, line 220 | `{ marginTop: 20 }` |
| `src/app/series/[series]/[edition]/page.tsx`, line 239 | `{ display: "flex", alignItems: "center", minHeight: 44 }` |
| `src/app/series/[series]/[edition]/page.tsx`, line 244 | `{ display: "flex", alignItems: "center", gap: 8, minHeight: 44, flexWrap: "wrap" }` |
| `src/app/series/[series]/page.tsx`, line 46 | `{ marginBottom: 16 }` |
| `src/app/series/[series]/page.tsx`, line 106 | `{ margin: "14px 0 0", fontSize: ".9375rem", color: "var(--ink-2)" }` |
| `src/app/series/[series]/page.tsx`, line 122 | `{ margin: 0 }` |
| `src/components/ChangeBlocks.tsx`, line 144 | `{ marginTop: 16 }` |
| `src/components/ChangeBlocks.tsx`, line 151 | `{ marginTop: 16 }` |

### Not defined in the stylesheet

- No dark theme, dark-mode media rule or theme switch.
- No shared custom properties for type sizes, spacing or radii. Buttons (`.btn`) use 4px corners, cards (`.card`) use 6px, and tags (`.tag`) use 3px.
- No monospace font family.
- `.card` has no border declaration; its edge comes from `--shadow-card`.

### Complete component and state styles

These blocks contain every rule from `src/app/globals.css`, the only stylesheet in this repository, with comments removed. They include backgrounds, layout, navigation, buttons, cards, forms, badges, links, and hover, focus, disabled and selected states. Rules are in cascade order, so later rules can override earlier ones.

#### Fonts, tokens and base styles

```css
@font-face { font-family:"Public Sans"; src:url(/fonts/PublicSans-var.woff) format("woff"); font-weight:100 900; font-display:swap; }
@font-face { font-family:"Source Serif"; src:url(/fonts/SourceSerif-400.woff) format("woff"); font-weight:400; font-style:normal; font-display:swap; }
@font-face { font-family:"Source Serif"; src:url(/fonts/SourceSerif-600.woff) format("woff"); font-weight:600 700; font-style:normal; font-display:swap; }
@font-face { font-family:"Source Serif"; src:url(/fonts/SourceSerif-400i.woff) format("woff"); font-weight:400; font-style:italic; font-display:swap; }
:root { --bg:#eae8de; --surface:#f5f3ec; --ink:#1b2420; --ink-2:#46504c; --ink-3:#5a635f; --rule:#c8c5b4; --rule-strong:#a9a692; --teal:#005e5a; --teal-dark:#00423f; --teal-tint:#d2e2dc; --ochre:#7a4f10; --ochre-tint:#eddcb8; --red:#8a2b24; --red-tint:#f1d9d3; --green:#2a5a2c; --green-tint:#d9e7d0; --font-ui:"Public Sans","Segoe UI",system-ui,-apple-system,sans-serif; --font-serif:"Source Serif","Source Serif 4","Source Serif Pro",Georgia,serif; --shadow-card:0 0 0 1px rgb(60 55 30 / .10),0 1px 2px -1px rgb(60 55 30 / .10),0 2px 4px 0 rgb(60 55 30 / .05); --wrap:1200px; }
*,*::before,*::after { box-sizing:border-box; }
html { -webkit-text-size-adjust:100%; -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; scroll-padding-top:24px; color-scheme:light; }
body { margin:0; background:var(--bg); color:var(--ink); font:400 1.0625rem/1.6 var(--font-ui); -webkit-tap-highlight-color:rgb(0 94 90 / .15); }
h1,h2,h3,h4 { font-family:var(--font-serif); font-weight:600; line-height:1.2; margin:0; text-wrap:balance; color:var(--ink); }
h1 { font-size:2.625rem; letter-spacing:-.01em; }
h2 { font-size:1.75rem; }
h3 { font-size:1.25rem; line-height:1.3; }
h4 { font-family:var(--font-ui); font-size:.8125rem; letter-spacing:.06em; text-transform:uppercase; font-weight:700; color:var(--ink-2); }
h2,h3,[id] { scroll-margin-top:24px; }
p { margin:0 0 1em; text-wrap:pretty; }
a { color:var(--teal); text-decoration-thickness:1px; text-underline-offset:.2em; transition:color .12s ease,background-color .12s ease,box-shadow .12s ease; }
a:hover { color:var(--teal-dark); text-decoration-thickness:2px; }
a:focus-visible,button:focus-visible,summary:focus-visible { outline:3px solid var(--ink); outline-offset:2px; border-radius:2px; }
ul,ol { margin:0; padding:0; }
.num { font-variant-numeric:tabular-nums; }
.sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
.skip { position:absolute; left:12px; top:-60px; background:var(--ink); color:#fff; padding:10px 16px; z-index:50; border-radius:3px; transition:top .12s ease; }
.skip:focus { top:12px; color:#fff; }
.wrap { max-width:var(--wrap); margin:0 auto; padding:0 32px; }
```

#### Independence strip

```css
.indep { background:var(--teal-dark); color:#fff; font-size:.8125rem; }
.indep .wrap { display:flex; flex-wrap:wrap; align-items:center; gap:0 8px; min-height:44px; }
.indep a { color:#fff; display:inline-flex; align-items:center; min-height:44px; white-space:nowrap; }
```

#### Header

```css
.site-header { background:var(--bg); border-bottom:2px solid var(--ink); }
.site-header .wrap { display:flex; align-items:center; justify-content:space-between; gap:24px; min-height:72px; }
.brand { display:flex; align-items:center; gap:12px; color:var(--ink); text-decoration:none; font-weight:700; font-size:1.25rem; letter-spacing:-.01em; min-height:44px; }
.brand:hover { color:var(--ink); text-decoration:none; }
.brand-mark { display:grid; place-items:center; width:34px; height:34px; background:var(--teal); color:#fff; border-radius:4px; font:700 1.0625rem/1 var(--font-ui); }
.brand small { display:block; font-size:.75rem; font-weight:500; color:var(--ink-2); letter-spacing:0; line-height:1.2; }
.nav { display:flex; gap:4px; list-style:none; }
.nav a { display:flex; align-items:center; min-height:44px; padding:0 14px; color:var(--ink); text-decoration:none; font-weight:500; font-size:.9375rem; border-bottom:3px solid transparent; transition:border-color .12s ease,color .12s ease; }
.nav a:hover { border-bottom-color:var(--rule-strong); color:var(--ink); }
.nav a[aria-current="page"] { border-bottom-color:var(--teal); font-weight:700; color:var(--teal-dark); }
```

#### Breadcrumbs

```css
.crumbs { padding:8px 0 0; font-size:.875rem; }
.crumbs ol { display:flex; flex-wrap:wrap; gap:4px 0; list-style:none; color:var(--ink-2); }
.crumbs li { display:flex; align-items:center; }
.crumbs li+li::before { content:"/"; margin:0 10px; color:var(--rule-strong); }
.crumbs a { color:var(--ink-2); display:inline-flex; align-items:center; min-height:44px; }
.crumbs a:hover { color:var(--teal-dark); }
.crumbs [aria-current] { color:var(--ink); font-weight:600; display:inline-flex; align-items:center; min-height:44px; }
```

#### Page header

```css
.page-head { padding:28px 0 32px; border-bottom:1px solid var(--rule); }
.eyebrow { font:700 .8125rem/1.2 var(--font-ui); letter-spacing:.08em; text-transform:uppercase; color:var(--teal); margin:0 0 12px; }
.lede { font-family:var(--font-serif); font-size:1.3125rem; line-height:1.5; color:var(--ink-2); max-width:42rem; margin-top:16px; }
```

#### Buttons

```css
.btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:0 20px; border-radius:4px; font:600 .9375rem/1 var(--font-ui); text-decoration:none; border:2px solid var(--teal); background:var(--teal); color:#fff; cursor:pointer; touch-action:manipulation; transition:background-color .12s ease,color .12s ease,transform .12s ease; }
.btn:hover { background:var(--teal-dark); border-color:var(--teal-dark); color:#fff; text-decoration:none; }
.btn:active { transform:scale(.98); }
.btn.ghost { background:transparent; color:var(--teal-dark); }
.btn.ghost:hover { background:var(--teal-tint); color:var(--teal-dark); }
.btn-row { display:flex; flex-wrap:wrap; gap:12px; margin-top:28px; }
.arrow { display:inline-block; transition:transform .15s ease; }
a:hover .arrow,.btn:hover .arrow { transform:translateX(3px); }
```

#### Tags

```css
.tag { display:inline-flex; align-items:center; gap:6px; font:600 .75rem/1 var(--font-ui); letter-spacing:.04em; text-transform:uppercase; padding:5px 8px; border-radius:3px; white-space:nowrap; }
.tag.changed { background:var(--ochre-tint); color:#5c3a07; }
.tag.added { background:var(--green-tint); color:var(--green); }
.tag.dropped { background:var(--red-tint); color:var(--red); }
.tag.neutral { background:rgb(27 36 32 / .08); color:var(--ink-2); }
.tag.teal { background:var(--teal-tint); color:var(--teal-dark); }
.tag.example { background:transparent; color:var(--ochre); box-shadow:inset 0 0 0 1px #c9b07a; }
.sym { font-weight:800; font-size:.9em; }
```

#### Sections

```css
.section { padding:48px 0; border-bottom:1px solid var(--rule); }
.section:last-of-type { border-bottom:0; }
.section-head { display:flex; align-items:baseline; justify-content:space-between; gap:24px; margin-bottom:24px; }
.section-head p { margin:0; color:var(--ink-2); max-width:36rem; }
.more { font-weight:600; font-size:.9375rem; white-space:nowrap; display:inline-flex; align-items:center; min-height:44px; }
```

#### Cards

```css
.card { background:var(--surface); border-radius:6px; box-shadow:var(--shadow-card); padding:24px; }
.grid-2 { display:grid; grid-template-columns:repeat(2,1fr); gap:24px; }
.grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
.series-card { display:flex; flex-direction:column; gap:12px; color:var(--ink); text-decoration:none; position:relative; transition:box-shadow .15s ease; }
.series-card:hover { color:var(--ink); text-decoration:none; box-shadow:0 0 0 2px var(--teal),0 4px 12px -2px rgb(60 55 30 / .18); }
.series-card h3,.series-card h2 { color:var(--ink); }
.series-card h2 { font-size:1.25rem; line-height:1.3; }
.series-card:hover h3,.series-card:hover h2 { text-decoration:underline; text-decoration-thickness:2px; text-decoration-color:var(--teal); text-underline-offset:.2em; }
.series-card .pub { font-size:.875rem; color:var(--ink-2); margin:0; }
.series-card .desc { font-size:.9375rem; color:var(--ink-2); margin:0; }
.series-meta { display:flex; flex-wrap:wrap; gap:8px; margin-top:auto; padding-top:16px; border-top:1px solid var(--rule); }
```

#### Home hero

```css
.hero { padding:56px 0 56px; border-bottom:1px solid var(--rule); }
.hero-grid { display:grid; grid-template-columns:minmax(0,7fr) minmax(0,5fr); gap:56px; align-items:center; }
.hero h1 { font-size:3.125rem; line-height:1.1; }
.legend { padding:0; overflow:hidden; }
.legend-head { padding:14px 20px; border-bottom:1px solid var(--rule); display:flex; justify-content:space-between; align-items:center; gap:12px; background:rgb(27 36 32 / .03); }
.legend-head strong { font-size:.9375rem; }
.legend ul { list-style:none; }
.legend li { display:grid; grid-template-columns:132px 1fr; gap:16px; padding:14px 20px; border-bottom:1px solid var(--rule); align-items:start; font-size:.9375rem; }
.legend li:last-child { border-bottom:0; }
.legend li span:last-child { color:var(--ink-2); }
.legend .tag { justify-self:start; }
```

#### Theme band

```css
.theme-band { background:var(--teal); color:#fff; border-radius:6px; padding:36px 40px; display:grid; grid-template-columns:minmax(0,1fr) auto; gap:32px; align-items:center; }
.theme-band h2,.theme-band h3 { color:#fff; }
.theme-band .eyebrow { color:#bfe0d9; }
.theme-band p { color:#e6f2ef; max-width:40rem; margin:12px 0 0; }
.theme-band .btn { background:#fff; color:var(--teal-dark); border-color:#fff; }
.theme-band .btn:hover { background:var(--teal-tint); border-color:var(--teal-tint); color:var(--teal-dark); }
.chips { display:flex; flex-wrap:wrap; gap:8px; list-style:none; margin-top:18px; }
.chips li { font-size:.8125rem; font-weight:600; padding:5px 10px; border-radius:3px; background:rgb(255 255 255 / .14); color:#fff; }
```

#### Data list rows

```css
.rows { list-style:none; border-top:2px solid var(--ink); }
.row { display:grid; grid-template-columns:140px minmax(0,1fr) auto; gap:24px; align-items:center; padding:18px 0; border-bottom:1px solid var(--rule); }
.row .date { font-size:.875rem; color:var(--ink-2); font-variant-numeric:tabular-nums; }
.row h3 { font-size:1.125rem; }
.row h3 a { color:var(--ink); text-decoration:none; display:inline-flex; align-items:center; min-height:44px; }
.row h3 a:hover { color:var(--teal-dark); text-decoration:underline; text-decoration-thickness:2px; }
.row p { margin:4px 0 0; font-size:.9375rem; color:var(--ink-2); }
```

#### Steps

```css
.steps { display:grid; grid-template-columns:repeat(3,1fr); gap:32px; list-style:none; counter-reset:s; }
.steps li { counter-increment:s; border-top:2px solid var(--ink); padding-top:16px; }
.steps li::before { content:"0" counter(s); display:block; font:700 .8125rem/1 var(--font-ui); letter-spacing:.08em; color:var(--teal); margin-bottom:12px; }
.steps h3 { font-size:1.125rem; margin-bottom:8px; }
.steps p { font-size:.9375rem; color:var(--ink-2); margin:0; }
```

#### Footer

```css
.site-footer { background:var(--ink); color:#d9dcd6; margin-top:24px; padding:48px 0 40px; font-size:.9375rem; }
.site-footer a { color:#fff; }
.foot-grid { display:grid; grid-template-columns:minmax(0,5fr) repeat(2,minmax(0,2fr)); gap:48px; }
.site-footer .foot-h { font:700 .8125rem/1.2 var(--font-ui); letter-spacing:.06em; text-transform:uppercase; color:#b9beb6; margin-bottom:12px; }
.site-footer ul { list-style:none; }
.site-footer li { margin:0; }
.site-footer li a { display:inline-flex; align-items:center; min-height:44px; }
.site-footer .fine { border-top:1px solid #3a4540; margin-top:32px; padding-top:20px; font-size:.8125rem; color:#b9beb6; max-width:56rem; }
.site-footer .brand { color:#fff; margin-bottom:12px; }
```

#### Series page: facts + timeline

```css
.page-grid { display:grid; grid-template-columns:minmax(0,1fr) 320px; gap:56px; padding:40px 0 56px; }
.facts { margin:0; display:grid; grid-template-columns:auto 1fr; gap:10px 20px; font-size:.9375rem; }
.facts dt { font-weight:700; color:var(--ink-2); }
.facts dd { margin:0; }
.side-box { padding:20px 22px; }
.side-box+.side-box { margin-top:20px; }
.side-box h3 { font-family:var(--font-ui); font-size:.8125rem; letter-spacing:.06em; text-transform:uppercase; color:var(--ink-2); margin-bottom:14px; }
.side-box ul { list-style:none; }
.side-box li { padding:4px 0; border-top:1px solid var(--rule); font-size:.9375rem; }
.side-box li a { display:inline-flex; align-items:center; min-height:44px; }
.side-box li small { display:block; color:var(--ink-2); margin-top:-6px; padding-bottom:6px; }
.side-box li:first-child { border-top:0; padding-top:0; }
.timeline { list-style:none; position:relative; margin:0; padding:0 0 0 36px; }
.timeline::before { content:""; position:absolute; left:11px; top:8px; bottom:8px; width:2px; background:var(--rule-strong); }
.tl-item { position:relative; margin-bottom:24px; }
.tl-item::before { content:""; position:absolute; left:-32px; top:28px; width:14px; height:14px; border-radius:50%; background:var(--teal); box-shadow:0 0 0 4px var(--bg); }
.tl-item.base::before { background:var(--bg); border:3px solid var(--teal); }
.tl-item.ghost::before { background:var(--bg); border:2px dashed var(--rule-strong); }
.tl-head { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px 14px; margin-bottom:6px; }
.tl-year { font:600 2rem/1 var(--font-serif); }
.tl-sub { font-size:.9375rem; color:var(--ink-2); }
.tl-links { display:flex; flex-wrap:wrap; align-items:center; gap:0 20px; margin:10px 0 0; font-size:.9375rem; list-style:none; }
.tl-links a { display:inline-flex; align-items:center; gap:.3em; min-height:44px; }
.tl-compare { margin-top:18px; padding:16px 18px; background:var(--teal-tint); border-radius:4px; display:flex; flex-wrap:wrap; gap:12px 20px; align-items:center; justify-content:space-between; }
.tl-compare p { margin:0; font-size:.9375rem; color:var(--teal-dark); max-width:30rem; }
.tl-item.ghost .card { background:transparent; box-shadow:none; border:1px dashed var(--rule-strong); }
.tl-item.ghost { margin-bottom:0; }
.tl-item.ghost .tl-year { color:var(--ink-3); }
.gap-note { margin:0 0 24px; padding:12px 0 12px 16px; border-left:3px solid var(--ochre); font-size:.9375rem; color:var(--ink-2); }
```

#### Change page

```css
.cp-meta { display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr); gap:20px; align-items:stretch; margin-top:28px; }
.ed-card { padding:18px 20px; }
.ed-card .k { font-size:.75rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--ink-2); }
.ed-card .y { font:600 2rem/1.1 var(--font-serif); margin:4px 0 2px; }
.ed-card p { margin:0; font-size:.875rem; color:var(--ink-2); }
.ed-card a { font-size:.875rem; font-weight:600; display:inline-flex; align-items:center; gap:.3em; min-height:44px; }
.ed-card.new { box-shadow:0 0 0 2px var(--teal); }
.cp-arrow { display:grid; place-items:center; font-size:1.75rem; color:var(--teal); }
.glance { margin-top:20px; display:grid; grid-template-columns:repeat(4,1fr); border:1px solid var(--rule-strong); border-radius:6px; background:var(--surface); overflow:hidden; }
.glance a { display:flex; flex-direction:column; gap:6px; padding:14px 18px; color:var(--ink); text-decoration:none; border-left:1px solid var(--rule); transition:background-color .12s ease; }
.glance a:first-child { border-left:0; }
.glance a:hover { background:var(--teal-tint); color:var(--ink); }
.glance strong { font:600 1.625rem/1 var(--font-serif); font-variant-numeric:tabular-nums; }
.glance span { font-size:.875rem; color:var(--ink-2); }
.example-note { margin:20px 0 0; font-size:.875rem; color:var(--ink-2); }
.cp-layout { display:grid; grid-template-columns:200px minmax(0,1fr); gap:56px; padding:40px 0 64px; }
.toc { position:sticky; top:24px; align-self:start; font-size:.9375rem; }
.toc h2 { font:700 .8125rem/1 var(--font-ui); letter-spacing:.08em; text-transform:uppercase; color:var(--ink-2); margin-bottom:12px; }
.toc ol { list-style:none; border-left:2px solid var(--rule); }
.toc a { display:flex; align-items:center; min-height:44px; padding:0 0 0 14px; margin-left:-2px; border-left:2px solid transparent; color:var(--ink-2); text-decoration:none; transition:border-color .12s ease,color .12s ease; }
.toc a:hover { color:var(--ink); border-left-color:var(--rule-strong); }
.toc a[aria-current="true"] { border-left-color:var(--teal); color:var(--teal-dark); font-weight:700; }
.toc-mobile { display:none; }
.block { padding:0 0 56px; }
.block-head { display:grid; grid-template-columns:auto 1fr; gap:14px; align-items:center; padding-bottom:14px; border-bottom:2px solid var(--ink); margin-bottom:8px; }
.block-head h2 { font-size:1.625rem; }
.block-head .sub { grid-column:1/-1; margin:0; color:var(--ink-2); font-size:.9375rem; }
.block-mark { width:34px; height:34px; display:grid; place-items:center; border-radius:4px; font:800 1.125rem/1 var(--font-ui); }
.block.changed .block-mark { background:var(--ochre-tint); color:#5c3a07; }
.block.added .block-mark { background:var(--green-tint); color:var(--green); }
.block.dropped .block-mark { background:var(--red-tint); color:var(--red); }
.block.impacts .block-mark { background:var(--teal-tint); color:var(--teal-dark); }
.item { padding:28px 0; border-bottom:1px solid var(--rule); }
.item:last-child { border-bottom:0; }
.item-top { display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; margin-bottom:10px; }
.item-top .tag { white-space:normal; max-width:100%; line-height:1.25; }
.item h3 { margin-bottom:8px; }
.item .summary { color:var(--ink); }
```

#### One line per edition when a summary or Top-changes text separates the years with a newline

```css
.summary-line { display:block; }
.summary-line + .summary-line { margin-top:.25em; }
.item .summary.ex { color:var(--ink-2); }
```

#### Quotes

```css
.quote { margin:0; padding:14px 18px; background:var(--surface); border-left:4px solid var(--rule-strong); border-radius:0 4px 4px 0; }
.quote blockquote { margin:0; font:400 1.0625rem/1.55 var(--font-serif); color:var(--ink); }
.quote figcaption { margin-top:10px; font-size:.8125rem; color:var(--ink-2); display:flex; flex-wrap:wrap; gap:4px 14px; align-items:center; }
.quote figcaption a { font-weight:600; display:inline-flex; align-items:center; gap:.3em; min-height:44px; }
.quote blockquote.extract { font:500 .9375rem/1.5 var(--font-ui); font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
.quote .quote-note { color:var(--ink-2); }
.pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; margin-top:16px; }
.pair .quote.prev { border-left-color:var(--rule-strong); }
.pair .quote.next { border-left-color:var(--teal); }
.pair-label { display:block; font:700 .75rem/1 var(--font-ui); letter-spacing:.08em; text-transform:uppercase; color:var(--ink-2); margin-bottom:10px; }
.quote.next .pair-label { color:var(--teal-dark); }
.quote.drop-q { border-left-color:var(--red); }
.term-chips { display:flex; flex-wrap:wrap; gap:8px; margin:4px 0 14px; list-style:none; }
.term-chips li { font:600 .9375rem/1 var(--font-ui); padding:7px 10px; border-radius:3px; background:var(--red-tint); color:var(--red); }
.question { margin:16px 0 0; padding:12px 16px; background:rgb(27 36 32 / .05); border-radius:4px; font-size:.9375rem; color:var(--ink); }
.question strong { color:var(--ink); }
.caveat { font-size:.875rem; color:var(--ink-2); margin:12px 0 0; }
```

#### Comparative analysis findings

```css
.assessments { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; margin-top:14px; }
.assessment p { margin:0; font-size:.9375rem; color:var(--ink); }
.change-note { margin:14px 0 0; font-size:.9375rem; color:var(--ink); }
.change-note strong,.significance strong,.numeric-note strong,.reviewer-note strong { color:var(--ink); }
.significance { margin:16px 0 0; padding:12px 16px; background:var(--surface); border-radius:4px; font-size:.9375rem; color:var(--ink-2); }
.numeric-note { margin:10px 0 0; font-size:.875rem; color:var(--ink-2); }
.reviewer-note { margin:10px 0 0; font-size:.875rem; color:var(--ink-2); }
.structural-group { margin-top:8px; }
.group-head { margin:28px 0 6px; padding-top:20px; border-top:2px solid var(--rule); font-size:1.125rem; }
.group-sub { margin:0 0 4px; color:var(--ink-2); font-size:.9375rem; }
.coverage-table .page-ref { white-space:nowrap; }
```

#### Let a coverage table that is wider than its column scroll inside its own box instead of widening the page

```css
.table-scroll { overflow-x:auto; }
.table-scroll:focus-visible { outline:3px solid var(--ink); outline-offset:2px; }
.coverage-table .sub-topic { display:block; font-weight:400; color:var(--ink-2); font-size:.8125rem; }
.open-flag { display:inline-block; margin-left:8px; padding:4px 6px; border-radius:3px; background:transparent; color:var(--ink-2); box-shadow:inset 0 0 0 1px var(--rule-strong); font:700 .6875rem/1 var(--font-ui); letter-spacing:.06em; text-transform:uppercase; }
```

#### Impacts and risks: two parts

```css
.ir { margin-top:16px; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); border-radius:6px; box-shadow:var(--shadow-card); overflow:hidden; background:var(--surface); }
.ir-part { padding:20px 22px; }
.ir-part+.ir-part { border-left:1px solid var(--rule); background:#eff0e6; box-shadow:inset 0 3px 0 var(--teal); }
.ir-part h4 { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px; }
.ir-part .quote { padding:0 0 0 16px; background:transparent; border-left:3px solid var(--teal); }
.ir-part .reading { font-size:1rem; color:var(--ink); margin:0 0 14px; }
.approved { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; padding-top:12px; border-top:1px solid var(--rule); font-size:.8125rem; color:var(--ink-2); }
.approved .badge { display:inline-flex; align-items:center; gap:6px; font-weight:700; color:var(--green); background:var(--green-tint); padding:5px 9px; border-radius:3px; }
.approved .badge svg { width:14px; height:14px; }
.ir.pending .ir-part+.ir-part { background:repeating-linear-gradient(135deg,#eceadf,#eceadf 10px,#e6e3d6 10px,#e6e3d6 20px); }
.pending-note { font-size:.9375rem; color:var(--ink-2); margin:0 0 12px; }
.badge.wait { display:inline-flex; align-items:center; gap:6px; font-weight:700; color:#5c3a07; background:var(--ochre-tint); padding:5px 9px; border-radius:3px; font-size:.8125rem; }
.kind { font:700 .75rem/1 var(--font-ui); letter-spacing:.06em; text-transform:uppercase; color:var(--ink-2); }
```

#### Source box

```css
.source-box { padding:24px 28px; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:32px; }
.source-box h3 { font-size:1.0625rem; margin-bottom:8px; }
.source-box ul { list-style:none; font-size:.9375rem; }
.source-box li { border-top:1px solid var(--rule); }
.source-box li a { display:block; padding:10px 0; min-height:44px; }
.source-box li:first-child { border-top:0; }
.pn { display:flex; justify-content:space-between; gap:24px; margin-top:32px; padding-top:20px; border-top:2px solid var(--ink); }
.pn a { display:flex; flex-direction:column; gap:2px; font-weight:600; text-decoration:none; min-height:44px; }
.pn a small { font-weight:500; color:var(--ink-2); font-size:.8125rem; }
.pn a:last-child { text-align:right; }
```

#### Themes

```css
.topic-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; list-style:none; }
.topic-grid a { display:flex; flex-direction:column; justify-content:space-between; gap:20px; min-height:104px; padding:16px 18px; background:var(--surface); border-radius:6px; box-shadow:var(--shadow-card); color:var(--ink); text-decoration:none; font-weight:600; transition:box-shadow .15s ease; }
.topic-grid a:hover { box-shadow:0 0 0 2px var(--teal); color:var(--ink); }
.topic-grid small { font-weight:500; color:var(--ink-2); font-size:.8125rem; }
table.cmp { width:100%; border-collapse:collapse; font-size:.9375rem; background:var(--surface); border-radius:6px; box-shadow:var(--shadow-card); overflow:hidden; }
.cmp caption { text-align:left; padding:0 0 12px; font-weight:600; font-size:.9375rem; color:var(--ink-2); }
.cmp th,.cmp td { text-align:left; padding:14px 18px; border-bottom:1px solid var(--rule); vertical-align:top; }
.cmp thead th { font:700 .75rem/1 var(--font-ui); letter-spacing:.07em; text-transform:uppercase; color:var(--ink-2); background:rgb(27 36 32 / .04); border-bottom:2px solid var(--ink); }
.cmp tbody th { font-weight:700; }
.cmp tbody th a { display:inline-flex; align-items:center; min-height:44px; }
.cmp tr:last-child td,.cmp tr:last-child th { border-bottom:0; }
.later { list-style:none; display:flex; flex-wrap:wrap; gap:10px; }
.later li { padding:9px 14px; border-radius:4px; box-shadow:inset 0 0 0 1px var(--rule-strong); color:var(--ink-2); font-size:.9375rem; }
```

#### Responsive

```css
@media (max-width:1080px) {
  .hero-grid { grid-template-columns:minmax(0,1fr); gap:36px; }
  .topic-grid { grid-template-columns:repeat(2,1fr); }
  .page-grid { grid-template-columns:minmax(0,1fr); gap:32px; }
  .cp-layout { grid-template-columns:minmax(0,1fr); gap:0; }
  .toc { display:none; }
  .toc-mobile { display:block; }
}
@media (max-width:760px) {
  body { font-size:1rem; }
  .wrap { padding:0 20px; }
  h1,.hero h1 { font-size:2rem; }
  h2 { font-size:1.5rem; }
  .lede { font-size:1.125rem; }
  .site-header .wrap { flex-wrap:wrap; gap:0; padding-top:8px; padding-bottom:0; }
  .brand small { display:none; }
  .nav { width:100%; overflow-x:auto; margin:0 -8px; padding:0 20px 0 12px; scrollbar-width:none; }
  .nav { gap:0; }
  .nav a { padding:0 8px; white-space:nowrap; font-size:.875rem; }
  .hero { padding:36px 0; }
  .grid-2,.grid-3,.steps,.source-box { grid-template-columns:1fr; }
  .theme-band { grid-template-columns:minmax(0,1fr); padding:28px 22px; }
  .row { grid-template-columns:minmax(0,1fr); gap:8px; }
  .section { padding:36px 0; }
  .section-head { flex-direction:column; gap:8px; }
  .foot-grid { grid-template-columns:minmax(0,1fr); gap:28px; }
  .cp-meta { grid-template-columns:1fr; }
  .cp-arrow { transform:rotate(90deg); height:24px; }
  .glance { grid-template-columns:repeat(2,1fr); }
  .glance a:nth-child(3) { border-left:0; }
  .glance a:nth-child(n+3) { border-top:1px solid var(--rule); }
  .pair,.ir { grid-template-columns:1fr; }
  .assessments { grid-template-columns:1fr; }
  .ir-part+.ir-part { border-left:0; border-top:1px solid var(--rule); }
  .topic-grid { grid-template-columns:1fr 1fr; }
  .legend li { grid-template-columns:minmax(0,1fr); gap:6px; }
  .tl-year { font-size:1.625rem; }
  .facts { grid-template-columns:minmax(0,1fr); gap:2px 0; }
  .facts dd { margin-bottom:10px; }
  .cmp thead { display:none; }
  .cmp tr,.cmp td,.cmp th { display:block; }
  .cmp td,.cmp th { border-bottom:0; padding:4px 16px; }
  .cmp tbody th { padding-top:14px; }
  .cmp tbody tr { border-bottom:1px solid var(--rule); padding-bottom:12px; }
  .cmp td::before { content:attr(data-label) ": "; font-weight:700; color:var(--ink-2); }
  .pn { flex-direction:column; }
  .pn a:last-child { text-align:left; }
  .toc-mobile summary { min-height:44px; }
}
.toc-mobile { margin:0 0 28px; background:var(--surface); border-radius:6px; box-shadow:var(--shadow-card); }
.toc-mobile summary { display:flex; align-items:center; min-height:44px; padding:0 16px; font-weight:700; cursor:pointer; }
.toc-mobile ol { list-style:none; padding:0 16px 8px; }
.toc-mobile a { display:flex; align-items:center; min-height:44px; border-top:1px solid var(--rule); text-decoration:none; color:var(--ink); }
@media (prefers-reduced-motion:reduce) {
  *,*::before,*::after { transition:none!important; animation:none!important; scroll-behavior:auto!important; }
  .arrow,a:hover .arrow,.btn:hover .arrow,.btn:active { transform:none!important; }
}
.side-box .chips { margin:0; }
.side-box .chips li { padding:5px 10px; border-top:0; background:var(--teal-tint); color:var(--teal-dark); font-size:.8125rem; }
```

#### Executive summary: one optional line plus up to three "Top changes" blocks (new in the app, not in the mockup)

```css
.exec { margin-top:28px; }
.exec-head { display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; }
.exec-head h2 { font-size:1.375rem; }
.exec-summary { font:400 1.1875rem/1.5 var(--font-serif); color:var(--ink); max-width:46rem; margin:10px 0 0; }
.top-changes { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; list-style:none; margin-top:16px; }
.top-change { display:flex; flex-direction:column; gap:10px; padding:18px 20px 8px; border-top:4px solid var(--rule-strong); }
.top-change.changed { border-top-color:var(--ochre); }
.top-change.added { border-top-color:var(--green); }
.top-change.dropped { border-top-color:var(--red); }
.top-change h3 { font-size:1.0625rem; }
.top-change p { margin:0; font-size:.9375rem; color:var(--ink-2); }
.top-change .go { margin-top:auto; display:inline-flex; align-items:center; gap:.4em; min-height:44px; font-weight:600; font-size:.9375rem; }
@media (max-width:900px) {
  .top-changes { grid-template-columns:1fr; }
}
```

#### Quote slots that are still placeholders

```css
.quote blockquote.ph { color:var(--ink-2); font-style:italic; }
```

#### Plain text pages

```css
.prose { max-width:42rem; padding:32px 0 64px; }
.prose h2 { margin:36px 0 10px; font-size:1.5rem; }
.prose ul { padding-left:20px; margin:0 0 1em; }
.prose li { margin-bottom:6px; }
.prose-note { margin:24px 0 0; }
.tl-links .tag { white-space:normal; }
```

#### Contact and intake page (roadmap V2-13)

```css
.contact-layout { display:grid; grid-template-columns:minmax(0,1fr) 320px; gap:48px; padding:36px 0 64px; align-items:start; }
.contact { min-width:0; max-width:44rem; }
.mode-tabs { display:flex; flex-wrap:wrap; gap:4px; padding:4px; background:var(--surface); border-radius:8px; box-shadow:var(--shadow-card); margin-bottom:24px; }
.mode-tab { flex:1 1 220px; min-height:44px; padding:8px 16px; border:0; border-radius:4px; background:transparent; color:var(--ink-2); font:600 .9375rem/1.3 var(--font-ui); cursor:pointer; touch-action:manipulation; transition:background-color .12s ease,color .12s ease,box-shadow .12s ease; }
.mode-tab:hover { color:var(--ink); background:rgb(27 36 32 / .05); }
.mode-tab[aria-selected="true"] { background:var(--teal); color:#fff; box-shadow:0 1px 2px rgb(60 55 30 / .18); }
.mode-tab[aria-selected="true"]:hover { background:var(--teal-dark); color:#fff; }
.mode-tab:focus-visible { outline:3px solid var(--ink); outline-offset:2px; }
.mode-panel:focus-visible { outline:3px solid var(--ink); outline-offset:4px; border-radius:4px; }
.mode-panel h2 { font-size:1.5rem; margin-bottom:8px; }
.panel-intro { color:var(--ink-2); margin-bottom:20px; }
.form-notice { padding:12px 16px; border-left:4px solid var(--ochre); background:var(--ochre-tint); color:#3e2806; border-radius:0 4px 4px 0; font-size:.9375rem; margin:0 0 24px; }
.field { margin:0 0 22px; min-width:0; }
.field label,.radio-group legend { display:block; font-weight:600; font-size:.9375rem; color:var(--ink); margin-bottom:6px; padding:0; }
.field .req { font-weight:500; color:var(--ink-2); }
.field .opt { font-weight:400; color:var(--ink-2); }
.field-hint { margin:6px 0 0; font-size:.875rem; color:var(--ink-2); }
.field input[type="text"],.field input[type="email"],.field textarea { display:block; width:100%; min-height:44px; padding:9px 12px; border:1px solid var(--rule-strong); border-radius:4px; background:#fff; color:var(--ink); font:400 1.0625rem/1.5 var(--font-ui); transition:border-color .12s ease,box-shadow .12s ease; }
.field textarea { resize:vertical; min-height:96px; }
.field input::placeholder,.field textarea::placeholder { color:var(--ink-3); opacity:1; }
.field input:focus-visible,.field textarea:focus-visible { outline:3px solid var(--ink); outline-offset:1px; border-color:var(--ink); }
.field.has-error input,.field.has-error textarea { border-color:var(--red); box-shadow:inset 0 0 0 1px var(--red); }
.field-error { margin:6px 0 0; font-size:.9375rem; font-weight:600; color:var(--red); }
.field-error span { display:inline-grid; place-items:center; width:18px; height:18px; margin-right:4px; border-radius:50%; background:var(--red); color:#fff; font-size:.75rem; line-height:1; }
.field-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 20px; }
.radio-group { border:0; padding:0; }
.radio { display:flex; align-items:center; gap:12px; min-height:44px; margin:0!important; font-weight:500!important; cursor:pointer; border-radius:4px; }
.radio input { width:22px; height:22px; margin:0; accent-color:var(--teal); cursor:pointer; flex:none; }
.radio:hover span { text-decoration:underline; text-underline-offset:.2em; }
.radio input:focus-visible { outline:3px solid var(--ink); outline-offset:2px; }
.hp { position:absolute; width:1px; height:1px; margin:-1px; padding:0; border:0; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
.form-alert { margin:0 0 22px; padding:14px 18px; border-left:4px solid var(--red); background:var(--red-tint); border-radius:0 4px 4px 0; color:var(--ink); }
.form-alert:focus-visible { outline:3px solid var(--ink); outline-offset:2px; }
.form-alert-title { margin:0 0 6px; font-weight:700; color:var(--red); }
.form-alert p:last-child { margin-bottom:0; }
.form-alert ul { margin:0; padding-left:20px; }
.form-alert li a { display:inline-flex; align-items:center; min-height:44px; color:var(--ink); }
.form-actions { align-items:center; margin-top:8px; }
.form-status { font-size:.9375rem; color:var(--ink-2); }
.btn[aria-disabled="true"] { cursor:progress; opacity:.85; }
.spinner { width:16px; height:16px; border-radius:50%; border:2px solid rgb(255 255 255 / .4); border-top-color:#fff; animation:spin .8s linear infinite; }
@keyframes spin {
  to { transform:rotate(360deg); }
}
.form-sent { padding:24px; background:var(--surface); border-radius:6px; box-shadow:var(--shadow-card); border-top:4px solid var(--green); }
.form-sent h3 { font-size:1.25rem; margin-bottom:8px; }
.form-sent h3:focus { outline:none; }
.form-sent h3:focus-visible { outline:3px solid var(--ink); outline-offset:4px; border-radius:2px; }
.form-sent p { color:var(--ink-2); }
.form-sent .btn-row { margin-top:8px; }
.contact-aside h2 { font-family:var(--font-ui); font-size:.8125rem; letter-spacing:.06em; text-transform:uppercase; color:var(--ink-2); margin-bottom:14px; }
.issue-link { margin:24px 0 0; font-size:.9375rem; }
.issue-link a { display:inline-flex; align-items:center; min-height:44px; }
@media (max-width:1080px) {
  .contact-layout { grid-template-columns:minmax(0,1fr); gap:32px; }
}
@media (max-width:760px) {
  .field-pair { grid-template-columns:minmax(0,1fr); }
  .mode-tab { flex-basis:100%; text-align:left; justify-content:flex-start; display:flex; align-items:center; }
  .contact-layout { padding-top:28px; }
}
@media (prefers-reduced-motion:reduce) {
  .spinner { animation:none; border-top-color:rgb(255 255 255 / .4); border-right-color:#fff; }
}
.series-note { text-wrap:pretty; }
```
