# Design System Specification: The Technical Editor

## 1. Overview & Creative North Star
This design system is built to transform the standard "tech blog" into a high-end editorial experience. We are moving away from the generic "boxes and wires" approach toward a philosophy we call **"The Technical Editor."** 

The Creative North Star for this system is **Structured Sophistication.** It balances the rigid, logical world of development with the fluid, expansive world of premium journalism. By utilizing intentional asymmetry—such as offset headers and oversized typography—we break the "template" look. We favor breathing room over density, and tonal depth over structural lines. The result is a platform that feels curated and authoritative, rather than merely assembled.

---

## 2. Colors & Surface Philosophy
The palette is a study in high-contrast precision. We use deep slates and navies to anchor the experience, with a vibrant blue to direct the eye.

### The "No-Line" Rule
Standard UI relies on 1px borders to separate content. In this design system, **we prohibit the use of solid borders for sectioning.** Boundaries must be defined through background color shifts. Use the `surface-container` tiers to create hierarchy. For example, a main content area on `surface` (#f9f9ff) is separated from a sidebar using `surface-container-low` (#f0f3ff).

### Surface Hierarchy & Nesting
Treat the UI as physical layers. Each step up in importance corresponds to a shift in the surface token:
*   **Base:** `surface` (#f9f9ff)
*   **Sectioning:** `surface-container-low` (#f0f3ff)
*   **Interactive Cards:** `surface-container` (#e7eeff)
*   **Floating Elements:** `surface-container-highest` (#d8e3fb)

### The Glass & Gradient Rule
To prevent the UI from feeling "flat," floating components (like navigation bars or hovering TOCs) should utilize **Glassmorphism.** Use a semi-transparent `surface` color (e.g., 80% opacity) with a `backdrop-blur` of 12px. 
*   **Signature Textures:** For primary CTAs and hero backgrounds, use a subtle linear gradient (135°) transitioning from `primary` (#0058be) to `primary_container` (#2170e4). This adds "soul" and depth that a flat hex code cannot achieve.

---

## 3. Typography
Our typography is the primary driver of the brand's technical authority.

*   **Display & Headlines:** We use `Space Grotesk`. Its geometric yet quirky construction mirrors the "tech" aesthetic while maintaining editorial elegance. Use `display-lg` (3.5rem) for hero titles to command attention.
*   **Body & Labels:** We use `Inter`. It is the gold standard for readability in technical contexts. 
*   **Technical Data:** While not in the primary scale, use `JetBrains Mono` for code snippets and metadata labels to provide a "developer-first" feel.

The hierarchy is extreme by design. A large `headline-lg` should sit in close proximity to a `label-md`, creating a "Big/Small" contrast that feels modern and intentional.

---

## 4. Elevation & Depth
We eschew traditional "drop shadows" in favor of **Tonal Layering.**

*   **The Layering Principle:** Depth is achieved by "stacking." Place a card using `surface-container-lowest` (#ffffff) on top of a `surface-container` (#e7eeff) background. This creates a natural "lift" without visual noise.
*   **Ambient Shadows:** If a floating effect is mandatory (e.g., a Modal), use a diffused shadow: `box-shadow: 0 20px 40px rgba(17, 28, 45, 0.06);`. The shadow color is a tinted version of `on-surface`, never pure black.
*   **The "Ghost Border":** If a container requires a border for accessibility (e.g., in Dark Mode), use the `outline-variant` token at **15% opacity**. We never use 100% opaque, high-contrast borders.

---

## 5. Components

### Buttons
*   **Primary:** High-contrast `primary` (#0058be) background with `on-primary` (#ffffff) text. Use `md` (0.375rem) roundedness.
*   **Secondary:** Ghost style. No background, use `primary` for text and a 1px "Ghost Border" using `outline-variant` at 20% opacity.
*   **Interaction:** On hover, shift background from `primary` to `primary_container`.

### Cards & Lists
*   **Rule:** Forbid divider lines. 
*   **Implementation:** Separate list items using `body-md` vertical padding (1.5rem) and subtle background shifts on hover (`surface-container-low`). 
*   **Editorial Cards:** Use `surface-container-lowest` for article cards. Ensure the typography leads—the headline should be at least `title-lg`.

### Input Fields
*   **State:** Use `surface-container-low` for the default state. Upon focus, transition the background to `surface` and apply a 2px `primary` bottom-border (not a full box border) to maintain the editorial feel.

### Chips
*   **Style:** Use `secondary_container` with `on_secondary_container` text. These should be strictly `full` (9999px) roundedness to contrast against the modular, sharper corners of cards.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace White Space:** Use the spacing scale aggressively. If you think a section needs a line, try adding 32px of extra space instead.
*   **Asymmetric Grids:** Align text to a 12-column grid, but allow images or code blocks to "break out" into the margins for a custom, high-end feel.
*   **Subtle Transitions:** Use 200ms ease-in-out for all hover states.

### Don't:
*   **Don't use 100% black:** Even in dark mode, use `on_surface` or `on_background` for text to maintain eye comfort.
*   **Don't use 1px solid borders for layout:** Use tonal shifts (`surface-container` tiers) instead.
*   **Don't crowd the content:** Avoid sidebars that are too busy. If it doesn't add value to the reader, remove it.
*   **Don't use default shadows:** Always use the tinted Ambient Shadow formula to ensure the depth feels integrated into the environment.