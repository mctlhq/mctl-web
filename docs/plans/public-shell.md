# Public shell: one bar, one footer, first screen at 1728×1117

> Update 2026-12-14 (owner): the bar has no Platform or Docs links and no theme
> switch (all sites follow the system theme). The footer is GitHub, Contact,
> Privacy. Russian stays only on alice. This overrides the text below.

Status: in progress (2026-12-13). mctl-web first screen is on
`feat/public-shell-first-screen`. The four app bars are not started.
The hub at mctl.ai already uses a single bar and a short footer. The four apps
stack a second bar under that chrome and each draw a different footer.

Checked live on 2026-12-13 against the default macOS display size,
**1728 × 1117**. That size is the viewport for this plan, including browser
chrome: a maximized window on that display is the check, and a 1728×1117
layout viewport is the number the screenshots were taken against.

## Surfaces

| URL | Repo | What is on screen now |
| --- | --- | --- |
| https://mctl.ai/ | mctl-web | One `site-head` (Apps, Approach, Platform, Docs). Hero, four cards, "Build on MCTL". Footer is `© 2026 MCTL` plus Contact, Privacy, GitHub (Docs only in the bar). The build band is cut off at the bottom of a 1728×1117 window. |
| https://tg.mctl.ai/ | mctl-telegram | `mx-head`, then a second bar (`Telegram` plus Docs, Platforms, Assistants, Examples, Demo, Manage). Account name collides with the theme switch. Two footers: the product link row, then `mx-foot`. |
| https://alice.mctl.ai/en/ | mctl-alice | `mx-head` (with EN/RU), then `alice-nav` (Alice, Setup guide, Manage access). Disclaimer plus a second link row, then `mx-foot`. |
| https://gm.mctl.ai/ | mctl-getmatch | `mx-head` (with EN/RU), then a second row (`Job Feed` and Sign in with Google). Footer area has a "Use system theme" button, a long disclaimer, then `mx-foot`. |
| https://academy.mctl.ai/ | mctl-academy | `mx-head`, then the course bar (Home, Practice, Mock exam, Mistakes, Progress, Connect via MCP, account). The account name wraps one letter per line beside the theme switch. `mx-foot` carries a longer link set than the hub, and the Nebius disclaimer sits under it. |

`docs.mctl.ai` uses the same `mx-head` / `mx-foot` and is out of this pass.

The shared markup and CSS live in `mctl-design` (`packages/css/src/ecosystem.css`,
story `Patterns/Public Site`). Each app copies the bar into its own template.
mctl.ai's bar is the sibling `site-head` in mctl-web and must stay visually the
same bar.

## Rules

**One sticky bar.** It is the mctl.ai bar: wordmark, Apps, Platform, Approach,
Docs, theme. An app may add only these controls inside that bar: the current
app marked in Apps, a language switch where the app has one, and one account
control. Product section links are not a second header. They sit in the page,
once, under the product title. A second full-bleed row, a second border, and a
second sticky offset are the defect this plan removes.

**One footer.** The mctl.ai footer, and only that:

- `© 2026 MCTL`
- Contact → https://mctl.ai/contact/
- Privacy → https://mctl.ai/privacy/
- GitHub → https://github.com/mctlhq

Docs stay in the bar (`https://docs.mctl.ai/`); they are not repeated in the footer.

A product disclaimer stays as one sentence on the same surface, above that
line, in the page width. It does not grow a second set of Docs, GitHub,
Privacy, Terms, or Support links. The theme switch stays in the bar. "Use
system theme" does not belong in the footer; the bar's theme control follows
the system when nothing is stored, and an explicit choice overrides it.

**The first screen fits 1728×1117.** On https://mctl.ai/ that means, without
page scroll: the bar, the hero (title, lede, diagram), the four app cards on
one row, and the "Build on MCTL" band. Nothing in those blocks is clipped and
nothing overflows horizontally. On each app the same viewport shows one bar
and the start of the product hero. The account name stays on one line. Cards
do not wrap to a second row at this width.

## Work

1. **mctl-web.** Done locally on `feat/public-shell-first-screen`, not
   deployed. At a 1728×1117 layout viewport the bar, hero, four cards, build
   band, and footer fit with no page scroll (band bottom 827px, document
   height 1117). A 1728×960 window still shows the full band. No second bar.
   Footer link set unchanged.
2. **mctl-design.** Add the account and language slots to the ecosystem bar
   story, and a check that a page with those slots still has one `header` and
   one `footer`. Document that product section links are in-page.
3. **mctl-telegram.** Remove the second bar from `internal/ui/chrome.go`.
   Move Docs, Platforms, Assistants, Examples, Demo, and Manage under the
   page title. Delete the `mctl-site-footer` link row. Keep the publisher
   sentence above `mx-foot`.
4. **mctl-alice.** Remove `alice-nav` in `public/index.html`. Setup guide and
   Manage access move under the title. Keep the Yandex disclaimer. Delete the
   inline link row that repeats Docs, GitHub, and Privacy.
5. **mctl-getmatch.** Remove the `Job Feed` / sign-in row in `web/index.html`.
   Sign-in moves into the bar. Delete the "Use system theme" button. Keep the
   getmatch disclaimer as one sentence above `mx-foot`.
6. **mctl-academy.** Remove the second `mctl-site-header` from `AppNav.vue`.
   Course links move under the course title. The account control stays in the
   bar and must not wrap. Hub footer matches mctl.ai (Contact, Privacy, GitHub), with the
   Nebius sentence above them. Course-local Privacy, Terms, Support, and Legal
   stay reachable from the product pages that own them, not from a second
   footer nav.

Each repo ships on its own branch and PR. The design-system story lands first
so the four apps copy one bar. mctl.ai can land in parallel: it already has
the bar and only has to fit the viewport.

## Done when

- A 1728×1117 window on each of the five URLs shows a single sticky bar.
- https://mctl.ai/ shows the hero, four cards, and "Build on MCTL" without
  scrolling.
- Each app footer is the hub footer plus at most one disclaimer sentence.
- The Academy and Telegram account names stay on one line beside the theme
  switch.
- Keyboard: Apps still opens and closes, theme and language still toggle, and
  the account control remains a button or link with a visible focus ring.
