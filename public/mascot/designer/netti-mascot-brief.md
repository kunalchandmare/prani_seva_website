# Netti Mascot — Motion Designer Brief

## Goal
Create a Rive (.riv) mascot of the real dog **Netti** for the Pran-Seva website.  
The dog must float on the page with **no solid background** (transparent).  
She walks, reacts to the cursor, and will later become a chat guide.

## Character
- Small scruffy cream/apricot terrier (not a Pomeranian)
- Wiry coat, longer muzzle, small dark eyes, apricot ears
- Wears a purple leopard-print coat with black harness straps
- Friendly, gentle, slightly playful personality

## Required deliverables
1. **netti.riv** (Rive file)
   - Artboard: square, ~400–600 px
   - Transparent background
   - State machine named exactly: **NettiSM**

2. Optional extras
   - PNG sequence or transparent WebM of the walk cycle (fallback)
   - Idle, hover, and click reaction clips

## State machine: NettiSM
Inputs the website code already expects:

| Input           | Type    | Range / notes                  |
|-----------------|---------|--------------------------------|
| lookX           | Number  | -1 to 1 (cursor horizontal)    |
| lookY           | Number  | -1 to 1 (cursor vertical)      |
| isHover         | Boolean | true when mouse over mascot    |
| click           | Trigger | fires on click                 |
| isTalking       | Boolean | for future chat                |
| celebrate       | Trigger | for future positive events     |
| reducedMotion   | Boolean | true = simpler/static pose     |

### Suggested states
- **Idle** — gentle breathing, occasional blink, soft tail wag
- **Walk** — looping walk cycle (used while user scrolls)
- **Look** — head/eyes follow lookX / lookY
- **Hover** — slight lean or ear perk when isHover = true
- **Click** — short happy reaction (head tilt, tongue, or bounce)
- **Talking** — mouth/ear movement when isTalking = true (future)

## Style notes
- Match the real dog from the attached reference video and photo
- Clean, soft lighting, no heavy outlines
- Must work on a cream (#f6f1e8) website background
- Keep the file lightweight (< 1–2 MB if possible)

## References attached
- Real Netti video (walking / posing)
- Real Netti photo
- Generated standing and side-view stills

## Contact
Once the .riv is ready, drop it into:
`public/mascot/netti.riv`

The existing React component (`NettiMascot.tsx`) will pick it up automatically.
