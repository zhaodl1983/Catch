# Design System Document: The Ethereal Interface

## 1. Overview & Creative North Star: "The Celestial Breath"
This design system moves away from the rigid, mechanical structures of traditional UI and toward a "Luminous Sanctuary." Our North Star is **The Celestial Breath**—a digital experience that feels less like a software application and more like an ambient environment. 

We achieve this by replacing solid containers with "Gaseous Layers" and traditional shadows with "Color Leakage." The layout should feel intentional and editorial, using asymmetry and significant negative space to allow the "Luminous Shadows" to breathe. We are not building boxes; we are arranging light in a void.

---

## 2. Colors & Atmospheric Depth
The palette is rooted in the `surface_container_lowest` (#0D0D15), creating a deep, "infinite" canvas.

### The "No-Line" Rule
Sectioning is achieved through tonal transitions, not strokes. To separate high-level sections, shift from `surface` to `surface_container_low`. Never use a solid 1px line to divide the page; let the change in depth define the boundary.

### Surface Hierarchy & Nesting
Treat the UI as a series of floating glass sheets. 
- **Base Layer:** `surface` (#13131b) or `surface_container_lowest` (#0d0d15).
- **Secondary Content:** `surface_container` (#1f1f27).
- **Interactive Floating Elements:** `surface_bright` (#393842) at 40% opacity with `backdrop-blur-3xl`.

### The "Glass & Gradient" Rule
All primary containers must use **Extreme Glassmorphism**:
- **Background:** `rgba(255, 255, 255, 0.03)`
- **Blur:** `backdrop-blur-3xl`
- **Border:** `1px solid rgba(255, 255, 255, 0.05)` (The "Ghost Border").

### Luminous Shadows (Color Leakage)
Instead of black drop shadows, use blurred radial gradients positioned *behind* components:
- **Primary Glow:** `#7C5DFF` at 15% opacity, 60px blur.
- **Secondary Glow:** `#FFB38E` at 10% opacity, 80px blur.
- Use these sparingly to highlight active states or key focal points.

---

## 3. Typography: Editorial Authority
The typography system is a dialogue between the timelessness of **Noto Serif** and the modern precision of **Manrope**.

*   **Display & Headlines (Noto Serif):** Used for storytelling and high-level hierarchy. These should feel like headers in a premium lifestyle magazine. Use `display-lg` (3.5rem) with generous letter-spacing to command attention.
*   **Body & Titles (Manrope):** Used for functional data and descriptions. Manrope’s geometric clarity balances the organic nature of the serif headlines.
*   **Accents (Champagne Gold):** Use `tertiary` (#D4AF37 at low saturation) for `label-sm` elements or tiny meta-data. This is our "signature of quality."

---

## 4. Elevation & Depth: Tonal Layering
We do not use standard Material Design elevation shadows. We use **Ambient Radiance**.

*   **The Layering Principle:** To lift an object, do not add a shadow. Instead, increase the transparency of the background blur or shift the token from `surface_container` to `surface_container_high`.
*   **Ghost Borders:** If a boundary is required for accessibility, use the `outline_variant` token at **10% opacity**. It should be felt, not seen.
*   **Depth through Motion:** Elements should appear to float. When hovering over a card, do not move it "up" (Y-axis); instead, increase the intensity of its background "Color Leakage" (`primary` glow).

---

## 5. Components

### Interactive Elements (Buttons)
**Never use solid fills.** 
- **Primary Action:** A "Ghost Border" of `primary` (#7C5DFF) with a 20px external glow of the same color. Text is `on_surface`.
- **Secondary Action:** A simple `outline` border with `backdrop-blur-md`.
- **States:** On hover, the internal background shifts from `transparent` to `rgba(124, 93, 255, 0.08)`.

### Cards
Cards must follow the "Extreme Glassmorphism" rule. 
- **Forbid Dividers:** Use `8px` of vertical whitespace to separate header from body.
- **Content:** Use `title-md` for card headers and `body-md` for descriptions.

### Inputs & Fields
- **Background:** `surface_container_low` at 50% opacity.
- **Border:** None, until focused.
- **Focus State:** A 1px border of `primary_container` (#937dff) with a soft outer glow.

### Chips & Tags
- **Style:** Pill-shaped (`rounded-full`). 
- **Fill:** `surface_variant` at 20% opacity.
- **Accent:** A tiny `2px` dot of `secondary` (#FFB38E) to indicate status.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Align text to the left but allow images or glow sources to bleed off the right edge of the viewport.
*   **Use Breathing Room:** Increase standard padding by 1.5x. This system requires "air" to look premium.
*   **Subtle Animation:** Use slow (500ms+), easing transitions for hover states to mimic a "breathing" effect.

### Don’t:
*   **Don’t use 100% White:** Use `on_surface` (#e4e1ed) for text to prevent harsh contrast against the void background.
*   **Don’t use Solid Dividers:** Never use `<hr>` tags or 1px solid lines to separate content. Use space or subtle tonal shifts.
*   **Don’t Over-Glow:** If everything glows, nothing is important. Reserve the `primary` glow for the single most important action on the screen.
*   **Don’t use Hard Corners:** Always follow the Roundedness Scale; high-end digital experiences are soft and approachable. Use `xl` (1.5rem) for main containers.