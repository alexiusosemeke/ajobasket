# AjoBasket customer dashboard design system

This dashboard-specific system uses the customer dashboard brief and meal,
subscription, and savings-progress references as evidence. It shares the AjoBasket
brand, but stays scoped so the existing marketing site can retain its own
editorial ledger styling.

## Design contract

- **Purpose:** help a household understand its food plan, contribution progress,
  next action, and fulfilment status at a glance.
- **Layout:** keep a 260px grouped sidebar and quiet topbar on desktop. Give the
  main content an 88rem maximum width and use a wider focal area for the active
  plan than for supporting activity.
- **Typography:** use Inter for navigation and data. Set page titles at 26–36px,
  section titles around 19px, and body copy at 15px; keep labels and metadata
  compact without making them faint. Georgia is an optional display accent for
  a large, human moment, not for controls or tables.
- **Visual character:** warm, precise, domestic, and dependable. Forest green
  carries navigation and primary actions; harvest gold is a small highlight.
- **Information order:** plan and next contribution first; activity and
  fulfilment next; account and support controls remain easy to find.
- **Density:** use a compact sidebar and topbar, then vary content width by
  importance. Give the active plan room to breathe; use compact rows for
  transactions and secondary facts.
- **Cards:** white or cream surfaces, fine warm-green borders, 12px default
  corners, and no default shadow. Reserve the subtle raised treatment for one
  clear focal panel or hoverable surface. Vary card size and structure by
  importance; do not turn every metric into an equal tile.
- **Spacing and rules:** use the 4px based spacing scale. Use fine borders to
  group rows and panel edges; reserve stronger contrast for the active nav item
  and keyboard focus. Keep whitespace around the plan summary and tighter rows
  in activity lists.
- **Progress:** use a labeled progress control with amount contributed,
  target amount, and any upcoming contribution date. Pair color with explicit
  text; keep the track simple and use one green fill, without decorative charts
  until there is meaningful contribution history to show.
- **Food imagery:** use relevant, documentary food photography with an honest
  caption. Keep it to package or fulfilment context and do not put imagery
  behind financial figures.
- **Responsive behavior:** desktop uses a 260px sidebar and flexible content;
  below 760px, navigation becomes a native, keyboard-operable disclosure and
  content stacks in reading order.
- **Interaction:** controls have clear hover and focus-visible states, at
  least 44px primary touch targets, and reduced-motion support.

## Tokens and components

Tailwind 4 theme tokens are defined in `src/index.css` using its CSS-first
`@theme` directive. `src/components/dashboard/dashboard.css` defines the
primitives’ visual behavior. Reusable React components live in
`src/components/dashboard/`:

- `DashboardButton` — primary, secondary, and quiet actions.
- `DashboardCard` — semantic, composable card with optional heading and action.
- `DashboardInput`, `DashboardSelect`, `DashboardTextarea` — labeled fields
  with hint and error associations.
- `DashboardStatus` — text-bearing positive, pending, attention, or neutral
  status badge.
- `DashboardProgress` — native progress element with accessible label and
  visible current/target text.
- `DashboardSidebar` and `DashboardTopbar` — shared dashboard navigation
  foundations, including a mobile disclosure menu.

Use the namespaced `dashboard-*` color, font, spacing, radius, and shadow theme
tokens for Tailwind utilities (for example, `bg-dashboard-forest`,
`p-dashboard-4`, and `rounded-dashboard-card`). Wrap dashboard screens in
`.dashboard-system` to apply the dashboard type and canvas defaults. Keep
dashboard-only colors and styles in this scope; do not redefine the marketing
site's global color tokens.
