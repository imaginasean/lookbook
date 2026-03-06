# D3.js Reference (Animated Interactive Sites)

Quick reference for common D3 patterns. Use when implementing or debugging.

## Module Imports (ESM)

```javascript
import * as d3 from "d3";
// Or individual modules:
// import { select, selectAll } from "d3-selection";
// import { transition } from "d3-transition";
// import { zoom } from "d3-zoom";
// import { scaleLinear, scaleBand, scaleTime } from "d3-scale";
// import { axisBottom, axisLeft } from "d3-axis";
```

## Scales

- **Linear**: `d3.scaleLinear().domain([min, max]).range([min, max])`
- **Band** (bars): `d3.scaleBand().domain(categories).range([0, width]).padding(0.1)`
- **Time**: `d3.scaleTime().domain([dateMin, dateMax]).range([0, width])`
- **Log**: `d3.scaleLog().domain([min, max]).range([height, 0])`
- **Ordinal colors**: `d3.scaleOrdinal(d3.schemeTableau10)` or `d3.schemeCategory10`

With zoom: use `transform.rescaleX(scale).domain()` to get zoomed domain; clone the scale before rescaling so the original isn’t mutated.

## Axes

- **Bottom**: `d3.axisBottom(xScale)`; call `svg.append("g").attr("transform", `translate(0,${height})`).call(axis)`
- **Left**: `d3.axisLeft(yScale)`
- **Tick formatting**: `.tickFormat(d3.format(","))` or `.tickFormat(d3.timeFormat("%Y"))`
- **Redraw on zoom**: Create axis with a rescaled copy of the scale (e.g. `event.transform.rescaleX(xScale)`), then `.call(axis)` again.

## Layouts

- **Hierarchy (tree, cluster, pack)**: `d3.hierarchy(data).sum(d => d.value)` then `d3.pack().size([w, h])(root)` (or `d3.tree()`, `d3.cluster()`).
- **Force**: `d3.forceSimulation(nodes).force("link", d3.forceLink(links).id(d => d.id)).force("charge", d3.forceManyBody()).force("center", d3.forceCenter(w/2, h/2))`. Tick handler updates positions and re-applies the enter-update-exit join.
- **Pie**: `d3.pie().value(d => d.value)(data)`; use `d3.arc()` for path generator.

## Zoom

```javascript
const zoom = d3.zoom()
  .scaleExtent([1, 20])
  .on("zoom", (event) => {
    g.attr("transform", event.transform);
    // If axes depend on scale: rescale and redraw axes
  });
svg.call(zoom);
```

## Interpolation

- **Numbers**: automatic.
- **Colors**: `d3.interpolateRgb(a, b)` or `d3.interpolate(a, b)`.
- **Paths**: `d3.interpolatePath(pathStart, pathEnd)` for morphing.
- **Strings with numbers**: D3 often interpolates; otherwise use `attrTween` with a custom `d3.interpolate` or number interpolation.

## Version Notes

- D3 v7+ is ESM-first; use `import * as d3 from "d3"` in modern bundlers.
- `d3-selection` and `d3-transition` are included in the default bundle; zoom, scale, axis, and layout are separate modules but re-exported from `"d3"`.
