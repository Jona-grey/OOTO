# Making the folder marks

How to produce a new mark that sits beside the twenty-four Jona supplied, without
it looking like a stranger in the grid.

Written 28 Dec 2026, after eight tiles came up blank.

---

## Honest note on where this spec comes from

I could not find a recorded prompt for how the original twenty-four were made.
They were supplied, not generated in a chat I can read back. So everything in the
"House style" section below is **measured off the existing files**, not recalled.
That is a stronger basis anyway: it describes what is actually on disk.

Everything in "Driving Gemini" is taken from the CRUCIBLE character-art sessions,
where the same approach was used in Jona's own Gemini.

---

## What is missing

Eight marks, one for each initiation. Nothing else is missing.

| Folder | What the word means in her system | Existing black original to work from |
|---|---|---|
| Reflect | looking at yourself honestly | `MIRROR.svg` - ornate hand mirror |
| Receive | taking in, being given to | `WATER BOWL.svg` - footed bowl |
| Revere | devotion, ceremony | `CANDLE.svg` - candle on a stand |
| Realign | steadying, returning to centre | `STONE FEATHER.svg` - anchor |
| Rewire | changing the pattern | `OCTOPUS.svg` - crowned octopus |
| Remember | what came before | `MOON.svg` - crowned crest over a moon |
| Remain | staying, endurance | `ARMOR.svg` - crowned standing figure |
| Rise | coming up and out | `OCTOSEAL.svg` - ORDO OCTOPODIS seal |

The black originals live in the repo root. They are the subject matter; they are
**not** the style to copy. The house style is the red marks.

---

## House style, measured from all twenty-four

- **320 x 320 pixels**, PNG, **transparent background**. Every one of the 24.
- **Art fills 88 to 92% of the frame**, averaging 90%, centred.
- **Line colour** around `#C80010` to `#E00407`: a deep red outline.
- **Interior fill** a pale warm pink, lightest tones around `#FFB6B4`, giving the
  soft shaded look rather than flat colour.
- Roughly **119 KB** each. They are illustrations, not flat icons.
- Subject sits alone. No frame, no border, no background shape, no text.
- Octopus arms are the running motif: they wrap, curl around or emerge from
  almost every object. That is what makes the set read as one family.

The brand red used elsewhere in the app is `#E81820` (`--red` in the CSS) and the
wordmark uses `#ED1C24`. The marks are slightly deeper than both.

---

## Prompt shape

Follow the structure that worked for the CRUCIBLE sheets: one subject, the style
stated plainly, then an explicit list of what must not appear.

> Make ONE square image on a pure white background: **[subject]**, with octopus
> arms curling around it. Style: hand-drawn illustration with a deep red outline
> and soft pale pink shading inside the lines, like a tattoo flash or an old
> engraving redrawn in red. One object only, centred, filling most of the frame.
> No frame, no border, no background shape, no text, no letters, no numbers, no
> logo, no person, no hands.

Say "pure white background" rather than transparent: the background is cut out
afterwards, and asking for transparency tends to produce a checkerboard drawn
into the picture.

---

## Driving Gemini (from the CRUCIBLE sessions)

Uses Jona's own Gemini in his browser, not Claude's.

1. `mcp__claude-in-chrome__tabs_create_mcp`, then navigate to `chatgpt.com`.
2. Optionally `mcp__claude-in-chrome__file_upload` an existing mark as a style
   reference, with a stable `ref` id.
3. Type the prompt, send.
4. Poll for the result: `document.querySelectorAll('main img')` filtered to
   `naturalWidth > 800 && complete`. While it is still working,
   `document.body.innerText.includes('Creating image')` is true.
5. **Two tabs in parallel roughly halves the time** on a batch. Track tabIds
   separately.

**Known failure:** text from an unrelated session can paste itself into the same
thread mid-generation. It happened twice during CRUCIBLE. The fix is to reply
"[subject] only, ignore the other text, it was pasted by mistake" and re-send.

Do not download anything without asking first.

---

## Turning the result into a usable mark

```python
from PIL import Image
im = Image.open(raw).convert("RGBA")

# 1. knock out the white background
px = im.load()
for y in range(im.size[1]):
    for x in range(im.size[0]):
        r, g, b, a = px[x, y]
        if r > 240 and g > 240 and b > 240:
            px[x, y] = (r, g, b, 0)

# 2. trim to the art, scale so the long side is 90% of 320, centre it
bb = im.split()[3].getbbox()
art = im.crop(bb)
t = int(320 * 0.90)
s = t / max(art.size)
art = art.resize((round(art.size[0]*s), round(art.size[1]*s)), Image.LANCZOS)
out = Image.new("RGBA", (320, 320), (0, 0, 0, 0))
out.paste(art, ((320-art.size[0])//2, (320-art.size[1])//2), art)
out.save(f"marks/{name}.png")
```

Filenames, lowercase, into `marks/`:
`reflect.png` `receive.png` `revere.png` `realign.png` `rewire.png`
`remember.png` `remain.png` `rise.png`

Then add each to the `MARKS` map in `pages/resources.html`. A folder with no
entry there simply shows no art, which is the current state.

---

## Check before shipping, and the mistake to avoid

Build a contact sheet of the new marks **next to the existing ones** and look at
it. Numbers are not enough.

On 28 Dec I tried to match the *amount of red* on each tile. That is the wrong
measure: it drove the line weight up until five of the eight engravings filled in
solid and every bit of detail was lost. They passed the numeric check and were
obviously ruined the moment I looked at them.

Match **line weight and the pale interior shading**, then look.

## How the eight were actually made (28 Dec 2026)

One icon at a time, described in words, does not match the set. Five tries on
Reflect alone came out lighter and finer than the 24, because those 24 were
made as one batch.

What worked, first try:

1. Drop the existing set in as a reference sheet.
2. Lay the new icons out as numbered slots, each with a detailed mini prompt
   underneath describing the object, the tentacle and the mass.
3. Tell Gemini to use the sheet as the reference and fill the slots.

Lyra writes the per-icon prompts. Jona runs the sheet.

Post work, done here: white background lifted to transparent, trimmed to the
art, scaled so the art fills 88.5% of a 320 square, recentred. That lands the
eight at 88.4-88.8% fill and 35.7% mean ink, against the 24's 88-89% and 37.6%.
