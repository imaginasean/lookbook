/**
 * Hero background viz — layered ribbons, glow, and drifting particles.
 * Motion is restrained so the fashion imagery stays dominant.
 */
(function () {
  const container = document.getElementById("hero-viz");
  if (!container) return;

  let width = container.clientWidth;
  let height = container.clientHeight;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ribbons = [
    { id: "r1", y: 0.18, amplitude: 36, speed: 0.00018, offset: 0.3, opacity: 0.16, strokeWidth: 1.2 },
    { id: "r2", y: 0.34, amplitude: 54, speed: 0.00014, offset: 1.5, opacity: 0.12, strokeWidth: 1.4 },
    { id: "r3", y: 0.56, amplitude: 44, speed: 0.00016, offset: 2.2, opacity: 0.12, strokeWidth: 1.1 },
    { id: "r4", y: 0.77, amplitude: 62, speed: 0.00013, offset: 3.4, opacity: 0.1, strokeWidth: 1.1 }
  ];

  function createParticles() {
    return Array.from({ length: 24 }, (_, index) => ({
      id: `p${index}`,
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.8,
      driftX: (Math.random() - 0.5) * 0.06,
      driftY: (Math.random() - 0.5) * 0.08,
      phase: Math.random() * Math.PI * 2
    }));
  }

  let particles = createParticles();
  const pointer = { x: width * 0.72, y: height * 0.32, active: false };
  const focus = { x: pointer.x, y: pointer.y };

  const svg = d3.select(container)
    .append("svg")
    .attr("width", "100%")
    .attr("height", "100%")
    .attr("viewBox", [0, 0, width, height])
    .attr("preserveAspectRatio", "xMidYMid slice")
    .attr("aria-hidden", "true");

  const defs = svg.append("defs");

  const ribbonGradient = defs.append("linearGradient")
    .attr("id", "hero-ribbon-gradient")
    .attr("x1", "0%")
    .attr("x2", "100%")
    .attr("y1", "0%")
    .attr("y2", "0%");

  ribbonGradient.append("stop").attr("offset", "0%").attr("stop-color", "#d8b37a").attr("stop-opacity", 0);
  ribbonGradient.append("stop").attr("offset", "22%").attr("stop-color", "#d8b37a").attr("stop-opacity", 0.95);
  ribbonGradient.append("stop").attr("offset", "78%").attr("stop-color", "#f0e4d6").attr("stop-opacity", 0.55);
  ribbonGradient.append("stop").attr("offset", "100%").attr("stop-color", "#ffffff").attr("stop-opacity", 0);

  const blur = defs.append("filter")
    .attr("id", "hero-blur");
  blur.append("feGaussianBlur")
    .attr("stdDeviation", "26");

  const glowLayer = svg.append("g");
  const ribbonLayer = svg.append("g");
  const particleLayer = svg.append("g");

  const glow = glowLayer.append("circle")
    .attr("fill", "rgba(216, 179, 122, 0.22)")
    .attr("filter", "url(#hero-blur)")
    .attr("r", Math.min(width, height) * 0.14)
    .attr("cx", focus.x)
    .attr("cy", focus.y);

  const line = d3.line().curve(d3.curveCatmullRom.alpha(0.65));

  const ribbonJoin = ribbonLayer.selectAll("path").data(ribbons, (d) => d.id);
  ribbonJoin.enter()
    .append("path")
    .attr("fill", "none")
    .attr("stroke", "url(#hero-ribbon-gradient)")
    .attr("stroke-linecap", "round")
    .attr("stroke-opacity", (d) => d.opacity)
    .attr("stroke-width", (d) => d.strokeWidth);

  const particleJoin = particleLayer.selectAll("circle").data(particles, (d) => d.id);
  particleJoin.enter()
    .append("circle")
    .attr("fill", "rgba(244, 234, 223, 0.7)")
    .attr("opacity", 0)
    .attr("r", (d) => d.radius)
    .transition()
    .duration(1400)
    .delay((_, index) => index * 30)
    .attr("opacity", 0.7);

  function ribbonPoints(ribbon, elapsed) {
    const wave = reducedMotion ? 0 : elapsed * ribbon.speed;
    return d3.range(0, 9).map((step) => {
      const x = (width / 8) * step;
      const noise = Math.sin(step * 0.9 + wave + ribbon.offset) * ribbon.amplitude;
      const lift = pointer.active ? ((focus.x / width) - 0.5) * 18 : 0;
      const y = height * ribbon.y + noise + lift;
      return [x, y];
    });
  }

  function render(elapsed = 0) {
    focus.x += (pointer.x - focus.x) * 0.06;
    focus.y += (pointer.y - focus.y) * 0.06;

    glow
      .attr("cx", focus.x)
      .attr("cy", focus.y)
      .attr("r", Math.max(140, Math.min(width, height) * 0.15));

    ribbonLayer.selectAll("path")
      .attr("d", (d) => line(ribbonPoints(d, elapsed)));

    particleLayer.selectAll("circle")
      .attr("cx", (d) => {
        if (!reducedMotion) {
          d.x += d.driftX + Math.sin(elapsed * 0.0003 + d.phase) * 0.04;
        }
        if (d.x < -20) d.x = width + 20;
        if (d.x > width + 20) d.x = -20;
        return d.x;
      })
      .attr("cy", (d) => {
        if (!reducedMotion) {
          d.y += d.driftY + Math.cos(elapsed * 0.00024 + d.phase) * 0.04;
        }
        if (d.y < -20) d.y = height + 20;
        if (d.y > height + 20) d.y = -20;
        return d.y;
      })
      .attr("opacity", (d) => 0.26 + Math.abs(Math.sin(elapsed * 0.00045 + d.phase)) * 0.38);
  }

  function resize() {
    width = container.clientWidth;
    height = container.clientHeight;
    svg.attr("viewBox", [0, 0, width, height]);
    particles = createParticles();
    particleLayer.selectAll("circle").data(particles, (d) => d.id)
      .join("circle")
      .attr("fill", "rgba(244, 234, 223, 0.7)")
      .attr("r", (d) => d.radius);
    if (!pointer.active) {
      pointer.x = width * 0.72;
      pointer.y = height * 0.32;
      focus.x = pointer.x;
      focus.y = pointer.y;
    }
    render();
  }

  container.addEventListener("pointermove", (event) => {
    const bounds = container.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
  });

  container.addEventListener("pointerleave", () => {
    pointer.x = width * 0.72;
    pointer.y = height * 0.32;
    pointer.active = false;
  });

  window.addEventListener("resize", resize);

  svg.style("opacity", 0)
    .transition()
    .duration(1600)
    .ease(d3.easeCubicOut)
    .style("opacity", 1);

  if (reducedMotion) {
    render();
    return;
  }

  d3.timer((elapsed) => {
    render(elapsed);
  });
})();
