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

Four sets exist. **Only `marks/` is used.** Checked 28 Dec 2026 by reading the
files, after an earlier version of this note got it wrong.

| Set | What | Colour | Used? |
|---|---|---|---|
| `marks/*.png` | 24 illustrated marks, 320px, transparent | red | **Yes** - dropdown nav and folder tiles |
| `icons/*.svg` | 24 simple line icons, 100 KB for the lot | red | No |
| `folders/*.svg` | 13 detailed engravings, 5.4 MB for the lot | **black** | No |
| root SVGs | the eight initiations | **black** | No - source material only |

The eight initiations map to the root engravings: Reflect=Mirror, Receive=Water
Bowl, Revere=Candle, Realign=Stone Feather, Rewire=Octopus, Remember=Moon,
Remain=Armor, Rise=Octoseal.

Also at root: `lyra.svg` and `tools.svg` were uploaded black and recoloured red
here, originals kept as `lyra-source.svg` and `tools-source.svg`.
`tools-filled.png` is the tools mark with a white plate behind the line work.

**Decision, 28 Dec 2026:** folder tiles use `marks/` and nothing else. A folder
with no mark of its own shows no art rather than borrowing another folder's.
Thirteen type folders have a mark. **The eight initiations do not, and are blank
until their marks are made** - see `MAKING-THE-MARKS.md` for the measured house
style, the prompt shape, the ChatGPT workflow and the post-processing.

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
