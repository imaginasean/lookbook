# Examples: Using This Skill

## Trendy Fashion Landing Page

**How to use the skill:** Ask the agent to build a trendy fashion landing page using D3.js, and mention the skill or say you want animated, interactive elements. The agent will apply this skill and follow its patterns.

**Example prompts:**
- "Using our D3 skill, build a trendy fashion landing page with an animated hero and interactive lookbook."
- "Create a fashion landing page with D3: data-driven hero shapes, smooth transitions, and hover effects on the collection grid."

**What the skill guides the agent to do:**

1. **Data binding** – Treat the landing page as data-driven: e.g. hero "motes" or shapes from an array, collection items from a `lookbook` array. Use a key (e.g. `d.id`) and a single enter-update-exit join per layer.

2. **Transitions** – Animate hero elements on load (staggered delay, `easeCubicInOut`), and on hover over collection cards (opacity/scale) with sensible duration (300–500 ms). No flashy motion that distracts from the content.

3. **Interactivity** – Hover on collection items to highlight and maybe show a quick transition; optional click to filter or open detail. If there’s a "trending" or stats section, drive it from data and transition values on change.

4. **Structure** – One join for hero shapes, one for collection cards (or links), so updates are predictable. Compute layout/positions once per data change.

5. **Accessibility** – Respect `prefers-reduced-motion`, keep interactive elements focusable, use labels/ARIA where needed.

**Runnable example:** See the project folder `fashion-landing-example/` for a minimal landing page built with these patterns (hero orbs, collection grid, D3 transitions and hover).
