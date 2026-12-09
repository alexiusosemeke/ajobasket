---
name: "AjoBasket"
description: "A warm, ruled household ledger for clear food-plan decisions."
world: "the-household-ledger"
colors:
  brand-green: "#183b2b"
  brand-green-light: "#28553d"
  brand-green-dark: "#10291e"
  brand-green-muted: "#315c40"
  warm-orange: "#d58a42"
  warm-orange-light: "#e9b77f"
  warm-orange-dark: "#b96f2e"
  warm-paper: "#faf9f5"
  white: "#ffffff"
  sage-muted: "#e9ebdd"
  sage-soft: "#eaefe8"
  sage-green: "#d9e1d1"
  secondary-text: "#587064"
  ledger-muted-text: "#28553d"
  inverse-text: "{colors.white}"
typography:
  display:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "clamp(2.8rem, 5.2vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.45rem)"
    fontWeight: 650
    lineHeight: 1.09
    letterSpacing: "-0.05em"
  title:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 1.75rem)"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0.06em"
shapes:
  buttons: "0px"
  spread: "0px"
spacing:
  container-gutter: "24px"
  home-spread-top: "36px"
  spread-inset: "clamp(32px, 5vw, 72px)"
  section: "responsive and content-specific"
components:
  button-primary:
    backgroundColor: "{colors.brand-green}"
    textColor: "{colors.inverse-text}"
    rounded: "0px"
    padding: "12px 18px"
  button-primary-hover:
    backgroundColor: "{colors.brand-green-light}"
    textColor: "{colors.inverse-text}"
    rounded: "0px"
    padding: "12px 18px"
  button-light:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.brand-green}"
    rounded: "0px"
    padding: "12px 18px"
  ruled-row:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.brand-green}"
    rounded: "0px"
    padding: "12px 0"
---

# Design System: AjoBasket

<!-- impeccable:design-map -->
Name: AjoBasket
World: the-household-ledger
Colors: primary: brand-green #183b2b; secondary: warm-orange #d58a42; neutral: warm-paper #faf9f5; semantic: ledger-muted-text #28553d
Fonts: Inter (display, headline, title, body, label)
Spacing: container-gutter 24px, home-spread-top 36px, spread-inset clamp(32px, 5vw, 72px), section responsive and content-specific
North Star: "The Household Ledger"
Rules:
- The Account-Orange Rule. Orange appears only in the AjoBasket wordmark and brand mark; primary actions, focus rings, and ledger accents remain green.
- The Honesty Rule. Unconfirmed package names, prices, schedules, areas, and fulfilment details use neutral text and status language.
- The No-Eyebrow Rule. Decorative kickers and repeated eyebrow labels are not canonical.
Elevation:
- Spread Ambient: 0 18px 48px rgba(16, 41, 30, 0.08)
- App Device: 0 18px 42px rgba(0, 0, 0, 0.18)
Don't:
- Don't present package names, prices, schedules, service areas, fulfilment details, or store availability as confirmed.
- Don't add eyebrow/kicker copy to decorative sections; the implementation does not canonize that pattern.
- Don't replace the ruled, flat-ledger geometry with large soft cards or elevated SaaS-style panels.
- Don't use generic stock UI photographs with ornamental overlays; the shipped treatment is documentary, attributed, and directly relevant.
Do:
- Do use ruled rows when showing steps, contribution stages, catalogue status, audience types, or FAQs.
- Do place a short dated or status margin note beside unconfirmed service facts.
- Do keep primary actions brand green and reserve orange for the account/brand mark.
- Do use the 760px breakpoint for collapsing navigation and grid layouts.
- Do preserve reduced-motion behavior: the observed row reveal has no animation when the system requests reduced motion.
Full: .impeccable/design-full.md (read a section when you need its detail)
