# Gym Buddy Stamps — design plan

**Subject:** a picture-first gym log that rewards showing up with a stamp.
**Who:** beginners, adults 50+, and anyone who does better with pictures than text. Many won't type or read much.
**Core action:** tap a machine photo, log it with big buttons, tap "Done", get a stamp.
**Moment of use:** standing next to the machine, phone in one hand, maybe without reading glasses, a little out of breath.

## Directions considered
1. Loyalty card (picked): warm white page, coral buttons, sunny yellow ink stamps like a coffee-shop punch card. Big photos of the real machines. Lexend type, built for readability.
2. Gym chalkboard: charcoal page, chalk-white type — lost: dark and dense, harder to read for older eyes; the owner asked for bright.
3. Sticker book: lots of colourful stickers and badges — lost: busy and edges toward babyish.

## Palette (tokens in src/global.css)
| name | hex | token |
| --- | --- | --- |
| Warm white page | #FFF8F1 | background |
| Card white | #FFFFFF | surface |
| Coral | #E0533A | accent (main buttons, active tab) |
| Coral mist | #FDE4DC | accent-soft / coral-soft |
| Sunny stamp | #FFC23D | sun (stamps) |
| Sun mist | #FFF0C9 | sun-soft (empty stamp spaces) |
| Ink | #2B211D | foreground |
| Ink soft | #67574F | muted |

Light only. Text on coral is bold and large (≥18 pt) so it clears 3:1; body text is ink on white (14:1).

## Type
Lexend everywhere (made for readability). ExtraBold for titles and big numbers, SemiBold for buttons. Big numerals (64–96 pt) for the timer, lap counter and steppers. A Text size setting (Normal / Large / Extra large) multiplies everything, on top of the phone's own text size.

## Imagery
Bright, airy community-gym photos in warm morning light, one machine per photo, nobody in frame. The user can swap any of them for their own photo.

## Shell
```
┌──────────────────────────────┐
│ Today              [stamp]x1 │  big title + today's stamps strip
│ ┌ photo card ──────────────┐ │
│ │  TREADMILL photo         │ │
│ │  Treadmill   ⏱ Minutes   │ │
│ │  Last time: 20 min       │ │
│ └──────────────────────────┘ │
│ ( Today  Stamps  History  Settings ) native glass tab bar, coral tint
└──────────────────────────────┘
```

## Screens
- Welcome: big stamp, one line, "Let's go".
- Today (home): today's stamps strip on top, then big photo cards. "Edit machines" at the bottom.
- Log (pushed): photo header, "Same as last time" card when there is a last time, then the body by type (timer / +1 lap / three steppers), "Done" fixed at the thumb.
- Celebration (full screen): the stamp drops onto the page, a cheerful line, card progress "4 of 10".
- Stamps: the current 10-space card, the reward, completed cards below.
- History: month calendar with stamp dots, monthly totals, tap a day → day screen with entries to edit or delete.
- Machine help: 3–4 steps with a photo space and one sentence, editable. Safety note.
- Settings: units, sound, vibration, text size, reward, safety note, delete all data.

## Signature moment
"The stamp lands": on the celebration screen the yellow stamp starts large and tilted above the card and presses down into place with a success haptic and a short chime (sound setting). With reduced motion on, it simply appears. A full card gets one extra celebration: the reward unlocks.

## Unmistakable
A coffee-shop punch card for the gym: real machine photos, giant buttons, and a sunny stamp for every day you show up — never a streak to lose.
