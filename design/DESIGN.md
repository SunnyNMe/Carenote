# Handoff Sheet — design plan

**Subject:** a care sheet handed from a parent to a sitter, aide or relative.
**Who:** a busy parent/caregiver, often 40+, not technical; the reader gets a PDF.
**Core action:** tap "Handoff" on a person, add today's notes, share the sheet.
**Moment of use:** at the door, five minutes before leaving, phone in one hand.

## Directions considered
1. Sage garden (picked — the user chose it): warm off-white page, sage cards, deep green accent, a turtle mascot (slow, steady, safe). Wide geometric titles.
2. Clipboard paper: kraft + ink navy, typewriter labels — lost: feels clinical/old.
3. Night-light: deep teal dark mode, amber accent — lost: the user picked a light design.

## Palette (tokens in src/global.css)
| name | hex | token |
| --- | --- | --- |
| Linen page | #F5F4EE | background |
| Paper card | #FBFBF7 | surface |
| Sage card | #DDE6D6 | surface-secondary (hero cards, search card) |
| Moss soft | #D3DFCC | accent-soft (light buttons, chips) |
| Forest | #4E7457 | accent (primary buttons, icon discs, active tab) |
| Pine ink | #17332C | foreground |
| Lichen grey | #6F7A73 | muted |
| Alert clay | #B4533E | danger (safety box in sheet) |

Light only — the picked design is light.

## Type
Sora ExtraBold for screen titles and card titles (wide, friendly, geometric). Lexend for body and controls (built for readability). Sizes from the picture: title ~28pt, card title 17–18, row title 15, meta 12–13. Text size setting scales all of it (0.9 / 1 / 1.2).

## Imagery
The turtle from the picked design, cut from the file, top-right of every tab header. Portraits are the user's own photos (from the device); the example profiles use the portraits in the picked design.

## Shell
```
┌──────────────────────────────┐
│ [pill]                 🐢    │
│ Big title                    │
│ subtitle                     │
│ ┌ sage hero card ──────────┐ │
│ └──────────────────────────┘ │
│ cards scroll under the bar   │
│ ( Home  Profiles History Set)│ native glass tab bar, forest tint
└──────────────────────────────┘
```

## Screens
Home: date pill, "3 care guides / Ready to share", turtle; sage hero "Today's handoff" with icon disc, chips, summary, dark "Share Handoff"; "Profiles" muted label; person cards (photo, name, age · note, last updated, n/4 essentials bar, chevron, light "Handoff" button).
Profiles: pill, "Your family profiles", cards with 4 stat tiles + "Manage Profile" (first dark), dashed "Add a family member".
History: search card with person chips + Date sort, month headings, handoff cards with "Latest", chips, "Duplicate Sheet".
Settings: four sage cards, each with forest icon disc + small label + headline + line, then controls (privacy tiles, lock switch, text size segmented pills, export/delete tiles).
Pushed screens (profile editor, new handoff, sheet preview) use the same page, sage cards, Sora titles and a round back button.

## Signature moment
"Sheet ready": after "Preview sheet" on New Handoff, the sheet paper slides up and settles, the safety box stamps in with a soft scale, and a success haptic fires. First handoff ever shared → a one-time "First sheet shared" celebration with the turtle.

## Unmistakable
A calm sage care-sheet app with a steady turtle, whose PDF always leads with allergies, safety and who to call.
