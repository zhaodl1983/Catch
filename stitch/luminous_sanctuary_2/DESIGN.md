# Design System: Emotional Minimal-Luxe

## 1. Overview & Creative North Star
**Creative North Star: "The Ethereal Sanctuary"**

This design system is not a utility; it is an atmosphere. We are moving away from the "app-as-a-tool" paradigm toward "app-as-a-sanctuary." By leveraging intentional asymmetry, extreme depth, and a "no-line" philosophy, we create a digital environment that feels like a quiet, sun-drenched room or a calm midnight garden. 

The goal is a "Gentle Catch"—where elements don’t snap into place but rather drift into view. We break the rigid, boxed-in look of traditional mobile apps by overlapping elegant serif typography across blurred boundaries and using luminous, breathing backgrounds that suggest life behind the glass.

---

## 2. Colors & Surface Philosophy
The palette is a dual-state emotional engine, transitioning between the deep introspection of night and the soft optimism of morning.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning. To define boundaries, you must use one of the following:
1.  **Background Shifts:** Place a `surface_container_low` card on a `surface` background.
2.  **Tonal Transitions:** Use a soft gradient transition between `surface` and `surface_container`.
3.  **Glassmorphism:** Use `backdrop-blur-3xl` to allow background "breathing blobs" to define the shape of the container.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of frosted glass.
- **Base Layer:** `surface` (#13131b) – The deep night foundation.
- **Secondary Sectioning:** `surface_container_low` (#1b1b23) – Subtle separation for grouping.
- **Actionable Containers:** `surface_container_high` (#292932) – For interactive elements.
- **Glass Overlays:** Use `surface` at 40% opacity with `backdrop-blur-3xl` for a premium, ethereal feel.

### Signature Textures
- **The Breathing Blob:** Use `primary` (#cabeff) and `secondary` (#ffb692) in large, 400px+ blurred circles in the background. Animate their opacity (10% to 30%) to simulate a "breathing" rhythm.
- **Luminous Shadows:** Replace gray shadows with `shadow-primary/10` or `shadow-secondary/10`. This mimics the way light refracts through colored glass.

---

## 3. Typography
We use a high-contrast pairing to balance emotional weight with modern clarity.

- **Display & Headlines (Noto Serif / Playfair Display):** These are our "emotional anchors." Use `display-lg` through `headline-sm` for titles that require a human touch. Use tight letter-spacing (-0.02em) for a high-end editorial look.
- **Body & Labels (Plus Jakarta Sans):** For functional information. This typeface is clean and airy, providing a modern counterpoint to the romanticism of the serif.
- **Visual Identity:** Titles should often be centered or use dramatic asymmetrical padding (e.g., more left-hand white space than right) to break the "template" feel.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering** and light simulation rather than structural lines.

### The Layering Principle
Stacking must feel natural. For a "Recover" (Morning) state, an inner card might use `surface_bright` on top of a `secondary_container` to create a soft, sun-filled glow.

### Ambient Shadows
For floating elements (like a "Catch" button):
- **Blur:** 40px - 60px.
- **Opacity:** 8%.
- **Color:** Use `primary` or `secondary` tokens to create a "glow" rather than a "shadow."

### The "Ghost Border" Fallback
If accessibility requires a container edge, use `outline_variant` (#46464f) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
- **Primary:** Use a subtle gradient from `primary` (#cabeff) to `primary_fixed_dim`. No border. Large `xl` (1.5rem) roundedness.
- **Secondary (Glass):** `surface_variant` at 20% opacity + `backdrop-blur-xl`.
- **States:** On hover/press, increase the `backdrop-blur` intensity rather than darkening the color.

### Input Fields
- **Styling:** No bottom line or box. Use a `surface_container_highest` background with `xl` corners.
- **Focus:** Transition the background to a slightly more luminous `primary_container`.

### Cards & Lists
- **Rule:** Forbid divider lines.
- **Implementation:** Use `surface_container_low` for the card body. To separate items within a list, use `12px` of vertical white space or a very subtle shift to `surface_container_highest` for the active item.

### The "Gentle Catch" Sheet
A bottom sheet component using `backdrop-blur-3xl` and `surface` at 60% opacity. The top handle should be a soft `outline_variant` pill, barely visible, inviting a gentle swipe.

---

## 6. Do’s and Don’ts

### Do:
- **Do** allow typography to overlap the edges of background "blobs."
- **Do** use asymmetrical margins (e.g., 32px left, 16px right) to create an editorial, high-end magazine feel.
- **Do** use `primary_fixed` for text on dark backgrounds to ensure a "luminous" readability.

### Don't:
- **Don't** use pure black (#000000) or pure white (#FFFFFF). Stick to the `surface` and `on_surface` tokens to maintain the moody, luxe atmosphere.
- **Don't** use standard 4px or 8px "drop shadows." They break the ethereal glass illusion.
- **Don't** use hard corners. Everything in this system should feel "sanded down" and soft to the touch (minimum `md` roundedness).
- **Don't** crowd the screen. If a screen feels "busy," increase the vertical spacing by 1.5x. Quiet intimacy requires breathing room.