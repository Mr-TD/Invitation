This wedding invitation website (originally showcased by **Balcony / itsbalcony.com**) is a single-page, scroll-driven digital experience styled around a **Royal Indian Heritage / Rajasthani Palace** aesthetic. Its appeal comes from combining cohesive palace illustrations with tactile, physics-inspired micro-interactions—opening gates, unfurling scrolls, a slot-machine date reveal, and swaying hanging photo frames.

---

## Visual Design System

Before coding, locking down the visual consistency is what makes the site feel like a luxury physical card brought to life:

- **Color Palette:**
- **Primary Maroon / Royal Burgundy:** `#5C1216` to `#6E161B` (doors, scrolls, ceremonies backdrop, CTA buttons)
- **Parchment Ivory / Cream:** `#F9F6EE` to `#EFECE3` (main canvas, event cards, center intro card)
- **Antique Gold:** `#C99A49` to `#D4AF37` (scroll rollers, Mughal arches, filigree borders, dividers)
- **Accent Pastels:** Soft lotus pink and muted sage green (subtle floral wallpaper pattern and lotus dividers)

- **Typography:**
- **Display & Headings:** High-contrast serif (e.g., _Cormorant Garamond_, _Playfair Display_, or _Cinzel_)
- **Couple Names & Photo Captions:** Elegant italic serif or light handwritten script
- **Traditional Invocation:** Clean Devanagari serif for _"श्री गणेशाय नमः"_

- **Audio:** A small floating toggle button in the top-right corner lets guests mute/unmute background wedding music, which begins playing right after the initial click (bypassing browser autoplay restrictions).

---

## Section-by-Section Breakdown

### 1. Interactive Royal Gate Overlay (`0:00 – 0:02`)

- **Layout:** Full-viewport (`100vh`) fixed overlay covering the page before entry. The background is textured maroon damask featuring gold floral motifs in the upper corners and two illustrated royal elephants facing inward at the bottom.
- **Center Card:** A vertical ivory panel with a thin gold border displaying a Lord Ganesha illustration, _"श्री गणेशाय नमः"_, a short invitation line, and a maroon **"Tap to open"** button.
- **Animation:** Clicking **"Tap to open"** triggers a two-step reveal:

1. The center ivory card folds/fades away so the maroon panels meet cleanly.
2. A glowing seam splits across the middle and the maroon panels part outward (top lifting up, bottom dropping down with slight perspective scaling), uncovering the main site underneath and starting the background music.

### 2. Hero Mandap Scene (`0:02 – 0:05`)

- **Layout:** Full-bleed daytime illustration of a sunlit royal palace courtyard with a floral wedding mandap centered under a blue sky, bordered by marble arches, greenery, and lit lanterns.
- **Animation:** Once the doors clear, the couple's names (**"Aditi & Rahul"**) fade in sequentially in the open sky area above the mandap.

### 3. Scroll-Linked Unfurling Family Scroll (`0:05 – 0:10`)

- **Layout:** A horizontal maroon parchment scroll capped with golden wooden rollers at the top and bottom, centered over a faint floral ivory wallpaper.
- **Content:** Centered white/gold text listing the bride's and groom's lineage (parents and grandparents), separated by a pink lotus-and-vine illustration.
- **Animation:** Tied directly to vertical scroll position—initially the two gold rollers sit closed together; as the user scrolls down, the bottom roller moves downward and smoothly reveals the scroll content inside.

### 4. Interactive "Reveal the Date" Slot-Machine (`0:10 – 0:17`)

- **Layout:** An ornate illustrated lotus crest sits above three maroon Mughal-arch plaques labeled **DATE**, **MONTH**, and **YEAR**, flanked by two royal elephants. Below them is a maroon **"Reveal the Date"** button.
- **Animation:**

1. The three plaques start empty.
2. Clicking **"Reveal the Date"** runs a fast vertical rolling odometer/slot-machine spin inside each plaque, cycling rapidly through numbers and months before locking onto **`11` | `OCT` | `2026**`.
3. Once locked, the button fades into **"Save the Date"** text while a golden confetti/sparkle particle burst radiates behind the lotus crest.

### 5. Arch Vignette & Swinging Horizontal Photo Gallery (`0:17 – 0:27`)

- **Transition Divider:** A wide semicircular arch cutout displaying a royal courtyard fountain bridges the date section to the photo gallery, followed by a slim lotus divider.
- **Layout:** A continuous thin red-and-gold string runs horizontally across the screen. Hanging from the string via V-shaped cords are alternating:
- **Framed Couple Photos:** Maroon wood-style frames with cream matting and handwritten captions beneath each photo.
- **Story Quote Cards:** Matching maroon frames holding white cards with short 2–3 line relationship milestones.

- **Animation:** Scrolling down pins this section and translates vertical scroll into **horizontal right-to-left scrolling**. Each frame has subtle **pendulum/tilt physics**—leaning slightly opposite the scroll direction as it moves and swinging gently back to vertical when scrolling stops.

### 6. "Ceremonies" Schedule Grid (`0:27 – 0:31`)

- **Layout:** Transitions into a deep maroon full-width section edged with antique gold corner filigree at the top and a subtle scalloped/torn-paper edge at the bottom.
- **Structure:** The heading **"Ceremonies"** fades in above a two-row grid separated by a thin gold lotus line:
- **Row 1 (3 cards):** Mehendi, Haldi, Sangeet
- **Row 2 (2 centered cards):** Vivaah, Reception

- **Card Anatomy:** Each card is shaped like an ivory Indian _jharokha_ (arched window) containing a custom event illustration at the top, event title, venue/city, a clickable map-pin icon, and a bottom bar with the date and time.

### 7. Additional Unfurling Scrolls (`0:31 – 0:36`)

- Reuses the same scroll-driven maroon roller component twice over the floral wallpaper background, separated by vertical floral ornaments:
- **Scroll 1 — "With Best Compliments From":** Extended family names (Chacha-Chachi, Tau-Tai, Bua, Mama-Mami).
- **Scroll 2 — "Things to Note":** Guest logistics such as valet parking, dress codes, or hotel details.

### 8. Quick-Action Icons & Modal Popup (`0:36 – 0:40`)

- **Layout:** Three circular ornate maroon/gold icons aligned horizontally below the final scroll: **Instagram**, **Venue Location (Map Pin)**, and **Add to Calendar**.
- **Interaction:** Clicking an icon blurs/dims the page and opens a clean white modal popup (e.g., _"Follow the Couple"_) with a primary maroon action button (**"Open Instagram"**) and a muted **"Not now"** close button.

### 9. Golden-Hour Palace Footer (`0:40 – 0:42`)

- **Layout:** The ivory background dissolves through a misty gradient into a warm sunset/golden-hour version of the royal palace courtyard—creating a day-to-night narrative bookend with the daytime hero mandap.
- **Centerpiece:** A gold-framed wooden easel standing in the courtyard displaying the closing message: **"Your Presence Means the World to Us"**.

---

## Technical Implementation Blueprint

If you want to build this yourself as a custom web app, here is the cleanest stack and exact approach for each effect:

| Feature / Effect                | Recommended Tooling                                     | Implementation Notes                                                                                                                                                                                                                                                                        |
| ------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core Framework**              | Next.js / React + Tailwind CSS (or Vanilla HTML/CSS/JS) | Keep it a single-page static build hosted free on Vercel, Netlify, or GitHub Pages.                                                                                                                                                                                                         |
| **Smooth Scrolling**            | **Lenis** (`@studio-freight/lenis`)                     | Gives the weighty, luxurious scroll feel essential for synced animations.                                                                                                                                                                                                                   |
| **Gate Opening & Hero Reveal**  | CSS 3D Transforms + **GSAP** or **Framer Motion**       | Lock `overflow: hidden` on `<body>` until "Tap to open" is clicked; trigger `<audio>.play()` inside the click handler so mobile browsers allow music.                                                                                                                                       |
| **Unfurling Scrolls**           | **GSAP ScrollTrigger** (`scrub: true`)                  | Animate `height` (or `clip-path: inset(0 0 100% 0)` to `inset(0 0 0% 0)`) of the scroll body while translating the bottom roller PNG downward in sync with scroll.                                                                                                                          |
| **Slot-Machine Date Reveal**    | CSS vertical keyframe strip + **canvas-confetti**       | Stack 10–15 values vertically inside an `overflow: hidden` container per plaque, animate `translateY` with a cubic-bezier ease-out, then fire gold particles on completion.                                                                                                                 |
| **Horizontal Swinging Gallery** | **GSAP ScrollTrigger** (`pin: true`) + velocity skew    | Map vertical scroll to `xPercent` on the gallery track; read `self.getVelocity()` inside `onUpdate` to apply a clamped `rotate` (`-4deg` to `+4deg`) with `transform-origin: top center` on each frame.                                                                                     |
| **Illustrations & Assets**      | Midjourney / Gemini Imagen + transparent PNGs           | Generate the daytime mandap, sunset courtyard, fountain arch, elephants, and ceremony arches with a single consistent style prompt (_"Rajasthani watercolor and gold leaf illustration, warm ivory background"_). Export ornaments as crisp SVGs or WebP files to keep mobile loading fast. |

### Practical Tips for Mobile Guests

Since most wedding invitations in India are opened directly inside **WhatsApp's in-app browser on phones**:

- Design the **vertical mobile viewport (`9:16`) first**, using portrait-cropped versions of the daytime hero mandap and sunset footer so the mandap doesn't get cut off.
- Stack the **Ceremonies** cards into a clean 1-column or 2-column mobile grid and add direct `[https://maps.google.com/?q=](https://maps.google.com/?q=)...` links to each venue pin plus an `.ics` file download for the calendar icon.
- Compress all artwork to **WebP** and preload the Gate + Hero assets first so the opening animation plays smoothly without lag on mobile data.

Would you like me to build a working starter prototype (in HTML/CSS/JS or React) for the whole site, or start by coding one of the signature animations like the unfurling scroll or swinging gallery?
