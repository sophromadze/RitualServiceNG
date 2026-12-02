# Design research - ritualservice.ge (2026-12-02)

Input for `DESIGN-PROPOSALS.md`. Method: sites were fetched as text (page structure, copy, CTAs). For the two reachable Georgian competitors the raw HTML and CSS were also downloaded to read colours, fonts and breakpoints. For the international sites no CSS was read, so no hex values are claimed for them. Where a site could not be fetched, this is noted and the research continued.

## 1. Georgian competitors

| Site | Fetched | Notes |
|---|---|---|
| hermes.ge | **No** - TLS certificate belongs to another domain (`msda.ge`) | Not assessable. (A broken certificate is itself a trust problem for a funeral site.) |
| hanubisi.ge | **No** - domain does not resolve | Hanubisi is listed in embassy funeral-company lists, but has no working site. |
| hadesi.ge | Yes (home + services/products page, HTML + CSS) | see below |
| damkrdzalavibiuro.ge | Yes | Same content, phones and footer ("L.T.D HADESI") as hadesi.ge - a mirror domain. |
| ritualebi.ge | Yes (home + coffins page, HTML + CSS) | see below |

### hadesi.ge / damkrdzalavibiuro.ge
- **Layout:** top bar (title + EN/GE/RU), logo, phone, nav (home / services and products with 12 sub-items / contact). Home: "24/7" heading, three phone numbers, intro line, bullet list of services, footer repeating the nav.
- **Colour / type (CSS):** Bootstrap 4.1 + white `#FFF`, black, greys `#DDD/#CECECE`, a teal-blue `#106e86`, yellow `#FDC526`, olive-gold `#A08945`. Fonts: self-hosted "mxedruli", "mtavruli", "bpg-nino" (classic BPG faces), Arial.
- **Products:** flat image grid; price inside the title ("სუდარა - 20 ლარიდან", "მერსედესი - 150₾"). Duplicated tiles, no descriptions, no filters.
- **Contact:** phone in the header; three different numbers on the home page; 24/7 in body text; repatriation mentioned.
- **Mobile:** viewport meta, Bootstrap breakpoints, `responsive.css`.
- **Works:** 24/7 is stated, prices are shown, the phone is up front.
- **Doesn't:** three numbers (which one do I call?), duplicate tiles, prices hidden in titles, "© 2019" footer - looks unmaintained.

### ritualebi.ge
- **Layout:** header with a long keyword-stuffed tagline, name, two phone numbers. Deep nested menu (products, services, information incl. cemeteries, churches, traditions, obituaries). Home: 24/7 intro, image tiles, then map / weather / flight-schedule widgets.
- **Colour / type (CSS):** greys `#333/#666/#3F3F3F`, white, an orange `#FF993F` / red `#ff3b0f` accent, blue `#0080FF` links. Fonts: Roboto, Open Sans, "Dancing Script" (cursive).
- **Products (`sasaxle.php`):** card grid, title ("სასახლე (წიფელი)"), product code (#01-#08), image. **No prices.**
- **Contact:** two phone numbers in the header, "24 საათის განმავლობაში", "without leaving the family's home".
- **Mobile:** single breakpoint at 767px, `maximum-scale=1` (blocks zoom - an accessibility problem).
- **Works:** model codes on coffin cards (people can say "#04" on the phone - we already do "მოდელი №N"), Orthodox burial-rite information page, phone up front.
- **Doesn't:** keyword-stuffed header text, dead `#` links, unrelated widgets (weather, flights), script font, dated look.

### Takeaway for the Georgian market
No local competitor has a calm, modern, well-typeset site. All look 2010s: Bootstrap or table-era layouts, several phone numbers, clutter, no clear "what happens now". **A restrained, well-typeset site with one phone number, honest prices and a fast catalog would stand out immediately.** Local conventions worth keeping: 24/7 stated plainly, the phone number visible at all times, prices shown ("X ლარიდან"), model codes on coffin cards, and an Orthodox / traditional register (ornament, serif, Mtavruli capitals) as cultural signals.

## 2. International funeral services

| Site | Fetched | Pattern notes |
|---|---|---|
| Farewill - farewill.com/funerals (UK) | Yes | Short hero, the price in the headline ("from £1,095"), a plain **three-step explainer**, the phone repeated in each section. Feels sales-led because of repeated quote CTAs and award badges next to prices. |
| Poppy's - poppysfunerals.co.uk (UK) | Yes | Top bar with phone + checklist link. FAQ "what to do when someone dies". Costs page: **three tiers with "From" prices + "What's included" lists**. Tone: "you shouldn't feel rushed". Heavy estimator forms and a long review wall. |
| Full Circle Funerals (UK) | Yes | Header "Call now" button, three product cards with "From £..." prices, **a long priced list of coffins/urns/vehicles in plain text**, four-office grid. Honest, but "Call now" leads to a contact page, not a number. |
| Fonus - fonus.se (Sweden) | Yes | Full-width calm hero, "Book a meeting" CTA, tiles "find branch / plan funeral / order headstone", separate paths for the bereaved and for guests. **No phone number on the home page** - a gap for urgent visitors. |
| Pure Cremation (UK) | Yes | **Separate paths: "someone has died" (24/7 line) vs "planning ahead"**; plain "what to do when someone dies" guide. Countdown banner and award strips undercut the calm. |
| Parting.com (US directory) | Yes | "Learn / Compare / Choose" three steps, a gentle questionnaire. Commercial press-logo strip. |
| Tulip Cremation (US) | No - redirects to another company's domain; not followed | - |

## 3. Adjacent calm-tone sites

| Site | Fetched | Pattern notes |
|---|---|---|
| St Christopher's Hospice (UK) | Yes | Candid, people-first photography; "small eyebrow label -> heading -> short text -> button" section rhythm; "Whoever you are, we're here to help". Fundraising noise and a deep mega-menu undercut it. |
| Marie Curie (UK) | Yes | **Phone in the header and as a tel: icon in the mobile header**; first-person routing cards ("I'm caring for someone..."). Donation banner at the top breaks the calm. |
| Mount Auburn Cemetery (US) | Yes | **Full-width landscape photo bands, large title, all-caps tagline, one sentence, one link** - a magazine rhythm. Phone only in the footer. |
| Forest Lawn (US) | Yes | Strongest urgent-help pattern: phone repeated, a **"A death has occurred" entry point** separated from planning, prices shown on cards. Sales tone ("Act now", financing) to avoid. |
| Skogskyrkogården (Stockholm) | Yes | The most restrained: wide landscape hero, each section = image + heading + 1-2 sentences + a text link, no buttons. Calm Scandinavian rhythm. No quick way to reach a person. |
| Wild at Heart (UK florist) | Yes | Editorial photo pairs, one CTA per block, generous spacing. Discount/urgency banners to avoid. |
| McQueens (UK florist) | No - the domain redirects to an unrelated casino site; not followed | - |

## 4. Patterns: what works, what to avoid

**Works (and is used in the proposals)**
1. **One phone number, always reachable.** Header on desktop, a tel: button on mobile (Marie Curie, Forest Lawn). Our competitors show 2-3 numbers; we show one.
2. **"Someone has died - what now" path** separate from browsing (Pure Cremation, Forest Lawn). On our site: the 24/7 line + "call us, we handle the rest" steps on home.
3. **Honest prices in plain text** with "from" wording (Farewill, Poppy's, Full Circle). We already have "600 ლარიდან" and a priced catalog: show it immediately, not behind a button.
4. **Three-step explainer** (Farewill, Parting): call -> we come and arrange -> the farewell. Our content supports this without new text (24/7 call, primary service, transportation/halls).
5. **Restrained section rhythm** (Skogskyrkogården, Mount Auburn, St Christopher's): eyebrow -> heading -> short text -> one link. Fewer boxes, more whitespace.
6. **Full-width landscape photography** for calm (Mount Auburn, Skogskyrkogården) - but only where photos are good; our photo set is uneven, so most variants keep photography framed and secondary.
7. **Compact inner-page headers.** The useful content (catalog, list of services) must be the first thing on inner pages; big heroes only on home.
8. **Cultural register.** Georgian ornament, serif and Mtavruli capitals signal tradition and dignity without religious kitsch.

**Avoid**
- Several phone numbers, countdowns, discount/urgency banners, award walls, sales verbs ("Act now").
- Mega-menus with dozens of entries; carousels; unrelated widgets.
- Keyword-stuffed visible text, script fonts, saturated "happy" accents (current red bar / yellow buttons).
- Blocking zoom (`maximum-scale=1`); low-contrast grey text.
- Hiding the price list behind a "show catalog" button (the current coffin pages do this).

## 5. How the research maps to the five directions

| Direction | Driven by |
|---|---|
| 1 Serene Dark / Classic | Evolution of the current dark header; the trust of a single, always-visible phone (Marie Curie); classic serif typography as local "dignity" signal; competitors' dated dark look done properly. |
| 2 Light Minimal / Ivory | Skogskyrkogården and Fonus restraint: whitespace, one link per block, quiet type; Poppy's "you shouldn't feel rushed" tone. |
| 3 Georgian Heritage | Local cultural register (hadesi.ge uses BPG Mtavruli faces; Orthodox rite pages on ritualebi.ge) - done with modern spacing instead of clutter. |
| 4 Editorial / Photographic | Mount Auburn and Wild at Heart: landscape photo bands, large titles, magazine rhythm, monochrome with one accent. |
| 5 Soft Contemporary | Farewill / Parting three-step clarity, Forest Lawn's "a death has occurred" path, Marie Curie mobile phone bar: mobile-first, rounded cards, plain steps. |

## Sources (fetched 2026-12-02)
hadesi.ge, damkrdzalavibiuro.ge, ritualebi.ge (incl. CSS); farewill.com/funerals, poppysfunerals.co.uk (+ /funeral-costs/), fullcirclefunerals.co.uk (+ /funeral-prices/), fonus.se, purecremation.co.uk, parting.com; stchristophers.org.uk, mariecurie.org.uk, mountauburn.org, forestlawn.com, skogskyrkogarden.stockholm, wildatheart.com. Not reachable: hermes.ge (certificate), hanubisi.ge (DNS), tulipcremation.com and mcqueens.co.uk (redirect to other domains, not followed). Additional Tbilisi providers found via the UK government's list of funeral directors in Georgia and the madloba.info directory.
