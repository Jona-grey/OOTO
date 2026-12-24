# Order of the Octopus

Leta Lucy's web app. A fork of the thic client dashboard, not a new design.

## Architecture — read this first

Three pieces. Do not change this mid-build.

1. **Squarespace** — `pdfprojects.com/ooto` holds a Code block. That block is a
   small loader: an iframe plus CSS. It is the shell, nothing more.
2. **GitHub Pages** — this repo, served at `jona-grey.github.io/OOTO/`
   (case-sensitive). Holds the dashboard and every page.
3. **Google Apps Script** — the data. Backend lives in `Code.gs`, which is
   **deliberately not in this repo** because it carries `ADMIN_KEY`.

Same pattern as the thic and Suplay Arena dashboards.

### The Squarespace block
The CSS that hides the Squarespace header and footer is wrapped in a
`body:not(.sqs-edit-mode-active)` guard. **Never remove that guard** — without
it the iframe covers the editing controls and the page cannot be edited again.

The iframe needs `allow="identity-credentials-get"` or Google sign-in fails
inside a cross-origin frame.

Do not put a height on the iframe tag. Inline styles beat the stylesheet, and
that is what caused the black band at the foot of the page.

## Sign-in
Google Identity Services. Client ID lives in `ooto-dashboard.html`.
Identity is stored in localStorage under **`ooto_leta_who_v1`** — sign-out must
clear that key, not `ooto-auth`, which nothing writes.

Authorized origins: `https://jona-grey.github.io` and `https://www.pdfprojects.com`.
Test user: Leta's Gmail.

## Settled decisions
- Visual system is thic's: white buttons with ink borders, red the exception.
- Palette is her red `#ED1C24` with gradients in shades of red only.
- All type larger than default — Leta is 51 and reads on a phone.
- The walkthrough lives in Help only and never triggers automatically.
- Entry model: people enter under any arm at any time, so months 7-9 are
  membership, not a cohort.
- Navigation is the hamburger (old menu) plus a tools circle that opens a grid
  of every tab. The bottom tab strip and gear are retired.
- Quotes are attributed "— Leta Lucy".

## Artwork
Two families, both his, both brand red:
- **Marks** — `marks/*.png`, one per tab.
- **Engravings** — the eight initiations at root (ARMOR, CANDLE, MIRROR, MOON,
  OCTOPUS, OCTOSEAL, STONE FEATHER, WATER BOWL) plus `folders/*.svg`.
- `lyra.svg` and `tools.svg` were uploaded black; recoloured red here. Originals
  kept as `lyra-source.svg` and `tools-source.svg`.
- `tools-filled.png` is the tools mark with a white plate behind the line work.

The eight initiations map to engravings: Reflect=Mirror, Receive=Water Bowl,
Revere=Candle, Realign=Stone Feather, Rewire=Octopus, Remember=Moon,
Remain=Armor, Rise=Octoseal.

## Gotchas that cost time
- **GitHub Pages caches.** Bump the `?b=` or `?v=` stamp after changing assets.
- **Apps Script refuses a custom `User-Agent`.** It throws. Leave it off.
- **`UrlFetchApp` needs the `script.external_request` scope.** Trigger the
  consent screen once by running a function that makes an outbound call.
- **`srcdoc` iframes have no origin**, so relative paths break and OAuth fails.
  Every path in `pages/` must be absolute to `jona-grey.github.io/OOTO/`.
- **`cv2.imread` without `IMREAD_UNCHANGED`** turns alpha into black. It wrecked
  a batch of marks once.
- **Menu entries use `file:`, not `page:`.** A `page:` key silently loads nothing
  and the tab shows whatever was open before it.
- The marquee shows **one quote per day**, counted from 2026-12-07. It is not a
  rotating ticker. Each half of the track must be at least as wide as the bar or
  the loop shows black.

## Still open
- Lyra voice capture never tested with a real microphone.
- Resources only ever read with the admin key, never as signed-in Leta.
- Three rows in the Sheet's `drops` tab say "LYRA TEST - delete me".
- Four more cover photographs (the rotation holds eight).
- The first workshop has no name yet.
- The eight-initiation quote mapping is Claude's, not Leta's. She should review it.
