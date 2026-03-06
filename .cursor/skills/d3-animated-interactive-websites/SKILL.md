---
name: d3-animated-interactive-websites
description: Build high-quality animated interactive websites and data visualizations using D3.js. Use when creating D3 visualizations, animated charts, interactive maps, transitions, zoom/brush/drag, or when the user mentions D3.js, data-driven graphics, or SVG animations.
---

# D3.js Animated Interactive Websites

## When to Apply

Use this skill when building or refining:
- Animated data visualizations (charts, graphs, maps)
- Interactive D3-driven web experiences (hover, click, zoom, brush, drag)
- Data-bound SVG/Canvas graphics with smooth transitions
- Dashboards or storytelling visuals that respond to data or user input

---

## Core Principles

1. **Data binding first**: Use the enter-update-exit pattern so the DOM reflects data; add animation on top.
2. **Transitions for meaning**: Animate to show change, guide attention, or reveal structure—avoid motion that obscures the data.
3. **Object constancy**: Use a stable key function (e.g. `d => d.id`) in `data()` so elements are tracked correctly across updates.
4. **Compose, don’t block**: Chain or sequence transitions with `.transition()`, `.delay()`, and transition events so the UI stays responsive.

---

## Data Binding and Updates

Always bind by key and handle enter, update, and exit:

```javascript
const key = d => d.id;

const join = svg.selectAll(".item").data(data, key);

// Enter
join.enter()
  .append("g")
  .attr("class", "item")
  .each(/* initial setup */);

// Update (existing + entered)
join
  .attr("transform", d => `translate(${x(d.x)},${y(d.y)})`)
  .transition()
  .duration(600)
  .ease(d3.easeCubicInOut)
  .attr(/* final state */);

// Exit
join.exit()
  .transition()
  .duration(300)
  .attr("opacity", 0)
  .remove();
```

Use a single `data(array, key)` call and one join; avoid re-selecting and re-binding without a key.

---

## Transitions

- **Basic**: Call `.transition()` before `.attr()`, `.style()`, or `.text()`. Set `.duration(ms)` and optionally `.delay(ms)` and `.ease(easing)`.
- **Easing**: Prefer `d3.easeCubicInOut` or `d3.easeQuadOut` for movement; use `d3.easeElastic` or `d3.easeBounce` sparingly for emphasis.
- **Chaining**: Each `.transition()` starts a new transition. Use the same transition object for multiple attributes so they animate together.
- **Custom interpolation**: Use `.attrTween()`, `.styleTween()`, or `.tween()` when you need to interpolate something D3 doesn’t handle (e.g. paths, complex strings). Prefer `d3.interpolate*` helpers where possible.
- **Lifecycle**: Use transition `.on("end", …)` for follow-up logic. Call `selection.interrupt()` to cancel in-flight transitions when data or interaction changes.

---

## Interactivity

- **Hover**: Use `.on("mouseenter", …)` and `.on("mouseleave", …)` (or pointer events) for tooltips and highlight; keep hit targets large enough for touch.
- **Click**: Use `.on("click", …)` for filtering, drilling down, or toggling; consider `event.stopPropagation()` if the chart is inside another clickable area.
- **Zoom**: Use `d3.zoom()` and apply the zoom transform to a `<g>` (e.g. `g.attr("transform", event.transform)`). For scales, use `event.transform.rescaleX(rescaleX)` (and rescaleY) so axes and data stay in sync.
- **Brush**: Use `d3.brush()` for range selection; sync brush extent with scale domains and redraw only what’s needed.
- **Drag**: Use `d3.drag()` for moving nodes or handles; update data in the drag handler and re-run the join so the rest of the chart stays consistent.

Always update the underlying data or scale state in event handlers, then re-run your join/update logic so the view stays consistent.

---

## Structure and Performance

- **One join per logical layer**: One `selectAll().data()` per type of element (e.g. circles, links, labels) to keep updates predictable.
- **Limit live selections**: Prefer updating bound data and one join over many fine-grained selections. Cache selections only when the same nodes are updated repeatedly without re-joining.
- **SVG vs Canvas**: Use SVG for moderate numbers of elements and when you need per-element events and transitions. Use Canvas (e.g. with a D3 layout and custom drawing) for very large datasets; handle interaction via hit-testing or overlay.
- **Avoid layout thrash**: Compute scales, layout (e.g. `d3.pack`, `d3.forceSimulation`), and geometry once per data change, then drive the DOM from the result.

---

## Accessibility and UX

- **Reduced motion**: Respect `prefers-reduced-motion: reduce` (e.g. `window.matchMedia("(prefers-reduced-motion: reduce)")`) by using zero or very short durations and no decorative motion.
- **Focus and keyboard**: Ensure interactive elements are focusable and that key actions (e.g. reset zoom, clear brush) are available via keyboard.
- **Labels and semantics**: Provide titles, ARIA attributes, or visible labels so screen readers and users can understand the chart. Avoid relying only on color to convey meaning.

---

## Checklist Before Delivering

- [ ] Data bound with a key function; enter/update/exit handled.
- [ ] Transitions have sensible duration/ease; no unnecessary motion.
- [ ] Zoom/brush/drag (if used) update scales or data and re-run update logic.
- [ ] Reduced motion respected where applicable.
- [ ] Interactive elements are focusable and keyboard-usable where appropriate.
- [ ] No duplicated or conflicting transition logic on the same elements.

---

## Additional Resources

- For D3 module imports, scale/axis helpers, and layout APIs, see [reference.md](reference.md).
- For a full example (trendy fashion landing page with hero viz and lookbook grid), see [examples.md](examples.md).
