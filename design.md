# Design System Document

## 1. Overview & Creative North Star: "Fresh & Balanced"
This design system sets the UI/UX foundation for **EatWise**. We reject the "clinical utility" look common in health trackers. Instead, our "Creative North Star" is **Fresh & Balanced**—a bright, warm environment that feels like a modern farm-to-table café or a premium wellness editorial. 

The interface should feel organic, welcoming, and vibrant, using ample negative space (cream/white base) to let the high-quality food imagery and dynamic green/orange accents shine.

---

## 2. Colors & The Surface Philosophy
The palette evokes freshness, vitality, and balance. 

- **Base / Surface (Cream/White):** `surface` (#FCFBF9) – A soft cream/warm white instead of harsh pure white. This prevents eye strain and feels more natural.
- **Primary (Vibrant Green):** `primary` (#2E7D32 to #4CAF50) – Represents health, progress, and nature. Used for primary CTAs, progress completion rings, and success states.
- **Secondary / Accent (Warm Orange):** `secondary` (#FF8A65 to #F4511E) – Represents energy, warnings, and highlighting. Used for streaks, alerts, and call-out badges.

### Surface Hierarchy & Layering 
Treat the UI as overlapping layers of physical material with varying depths:
- **Level 0 (Base Canvas):** `surface` (#FCFBF9) - The main background of the app.
- **Level 1 (Cards & Containers):** `surface_container_lowest` (#FFFFFF) - Pure white cards that subtly pop against the cream background.
- **Visual Separation:** Avoid harsh 1px borders. Use soft tonal shifts or extensive spacing (`spacing_12` / 3rem) to define boundaries.

---

## 3. Typography: Clean & Friendly
Our typography needs to balance the readability of heavy data (macros, logs) with a friendly, non-intimidating aesthetic.

- **Display & Headlines (Outfit or Poppins):** Used for "The Hook". Rounded, friendly sans-serifs for the greeting, macro summaries, and major sections.
- **Body & UI (Inter или Roboto):** Used for "The Utility". High legibility for the nitty-gritty details, ingredient lists, and caloric breakdowns.

---

## 4. Elevation & Depth
We use elevation specifically to draw attention to interactive or floating elements.
- **Cards:** Flat or with a microscopic, colored shadow (`24px blur`, 4% opacity of the Primary Green) so they feel grounded.
- **Floating Action Buttons (e.g., The AI Photo Logger):** Should have a pronounced, warm shadow and utilize a subtle glassmorphic effect if overlapping content.

---

## 5. Component Styling Rules

### The Dashboard Macro Rings
- **Design:** Instead of standard thin tracking rings, use thick, rounded-cap arcs. 
- **Colors:** Green for "On Track" or generic goals, layered with Orange for specific warnings (e.g., "Over Fat Limit"). 

### Photo Logger CTA
- **Style:** A floating, prominent primary button.
- **Color:** A subtle gradient from `Primary` (Green) to a slightly lighter shade. It should feel inviting to press.

### Daily Timeline Feed
- **Layout:** Vertical timeline with no connecting line. Just well-spaced white cards on the cream background.
- **Images:** Food photos should have an `lg` (2rem) corner radius. Use a slight gradient overlay at the bottom if text needs to sit directly on the image.

### AI Coach Chat Interface
- **Bubbles:** 
  - AI responses: `surface_container_low` (very light cream/gray) with `on_surface` text.
  - User responses: `primary` (Green) with `on_primary` (White) text.
- **Shape:** Rounded bubbles, avoiding sharp points to keep the friendly aesthetic.

---

## 6. Do's and Don'ts

### Do
- **Do** use the Warm Orange accent sparingly to draw eyes to important AI insights or missing information (like hydration gaps).
- **Do** leave generous white-space (cream-space) around cards to let the UI "breathe".
- **Do** make data visualization friendly. Use thick lines, rounded corners, and clear labels.

### Don'ts
- **Don't** use standard harsh reds for errors; rely on the warmer orange/tertiary colors to guide rather than punishing the user.
- **Don't** use generic shadow templates. Everything should feel softly lit.
- **Don't** rely on tight, boxy data tables. Even list items should feel like individual, touchable elements.
