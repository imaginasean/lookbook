/**
 * Lookbook grid — data-driven editorial cards with a synced feature panel.
 */
(function () {
  const gridEl = document.getElementById("lookbook-grid");
  const panelEl = document.getElementById("selected-look");
  if (!gridEl || !panelEl) return;

  const data = [
    {
      id: "01",
      name: "Satin Departure",
      category: "Evening layer",
      season: "Look 01",
      blurb: "Liquid satin, clean shoulders, and a silhouette that catches light like a moving spotlight.",
      palette: "Espresso / Champagne",
      materials: "Satin twill / sheer knit",
      note: "Pair with tonal heels and almost no jewelry.",
      price: "$640 cue",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "02",
      name: "Tailored Light",
      category: "Soft suiting",
      season: "Look 02",
      blurb: "A relaxed blazer and fluid trouser combination that feels polished without losing movement.",
      palette: "Stone / Ink",
      materials: "Wool blend / matte viscose",
      note: "Designed for long vertical lines and a quiet finish.",
      price: "$720 cue",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "03",
      name: "Gallery Walk",
      category: "City outerwear",
      season: "Look 03",
      blurb: "Architectural outerwear with a refined edge, ideal for campaign imagery and street-level editorial shots.",
      palette: "Coal / Camel",
      materials: "Brushed wool / leather trim",
      note: "Ground with clean accessories and sharp boots.",
      price: "$890 cue",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "04",
      name: "After Hours Silk",
      category: "Slip dressing",
      season: "Look 04",
      blurb: "Minimal lines and reflective fabric create a look that reads romantic and modern at the same time.",
      palette: "Bronze / Noir",
      materials: "Silk satin / fine jersey",
      note: "Let the texture do the talking.",
      price: "$580 cue",
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "05",
      name: "Weekend Atelier",
      category: "Relaxed set",
      season: "Look 05",
      blurb: "Easy tailoring and tactile fabric give this look a high-low balance that feels instantly wearable.",
      palette: "Oat / Walnut",
      materials: "Cotton linen / soft twill",
      note: "Style with oversized eyewear and a structured tote.",
      price: "$460 cue",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "06",
      name: "Monochrome Tempo",
      category: "Statement black",
      season: "Look 06",
      blurb: "Sculpted shape and a dark palette create a campaign-ready finish with bold contrast and presence.",
      palette: "Black / Smoke",
      materials: "Crepe / polished leather",
      note: "Keep the framing clean and the movement slow.",
      price: "$760 cue",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cardEnterDuration = reducedMotion ? 0 : 700;
  const panelDuration = reducedMotion ? 0 : 420;

  const container = d3.select(gridEl);
  const panel = {
    image: document.getElementById("selected-look-image"),
    badge: document.getElementById("selected-look-badge"),
    category: document.getElementById("selected-look-category"),
    title: document.getElementById("selected-look-title"),
    description: document.getElementById("selected-look-description"),
    palette: document.getElementById("selected-look-palette"),
    materials: document.getElementById("selected-look-materials"),
    note: document.getElementById("selected-look-note"),
    price: document.getElementById("selected-look-price")
  };

  let activeId = data[0].id;

  function updatePanel(item) {
    activeId = item.id;
    const imageSelection = d3.select(panel.image).interrupt();

    if (reducedMotion || !panel.image.getAttribute("src")) {
      panel.image.src = item.image;
      panel.image.alt = item.name;
      imageSelection.style("opacity", 1);
    } else {
      imageSelection
        .transition()
        .duration(panelDuration)
        .ease(d3.easeCubicOut)
        .style("opacity", 0.35)
        .on("end", function () {
          panel.image.src = item.image;
          panel.image.alt = item.name;
          d3.select(this)
            .transition()
            .duration(panelDuration)
            .ease(d3.easeCubicOut)
            .style("opacity", 1);
        });
    }

    d3.select(panel.badge).text(item.season);
    d3.select(panel.category).text(item.category);
    d3.select(panel.title).text(item.name);
    d3.select(panel.description).text(item.blurb);
    d3.select(panel.palette).text(item.palette);
    d3.select(panel.materials).text(item.materials);
    d3.select(panel.note).text(item.note);
    d3.select(panel.price).text(item.price);

    container.selectAll(".card")
      .attr("data-active", (d) => (d.id === activeId ? "true" : "false"));
  }

  const wrapperJoin = container.selectAll(".card-wrapper")
    .data(data, (d) => d.id)
    .join("div")
    .attr("class", "card-wrapper")
    .style("opacity", 0)
    .style("transform", "translateY(28px)");

  const cardJoin = wrapperJoin.selectAll("a.card")
    .data((d) => [d], (d) => d.id)
    .join("a")
    .attr("class", "card")
    .attr("href", "#selected-look")
    .attr("aria-label", (d) => `View ${d.name}`)
    .attr("data-active", (d) => (d.id === activeId ? "true" : "false"));

  cardJoin.selectAll("*").remove();

  const imageContainer = cardJoin.append("div")
    .attr("class", "card__img-container");

  imageContainer.append("div")
    .attr("class", "card__img")
    .style("background-image", (d) => `url("${d.image}")`);

  cardJoin.append("div").attr("class", "card__veil");

  const overlay = cardJoin.append("div").attr("class", "card__overlay");

  overlay.append("div")
    .attr("class", "card__topline")
    .html((d) => `<span>${d.season}</span><span class="card__pill">${d.category}</span>`);

  overlay.append("div")
    .attr("class", "card__content")
    .html((d) => `
      <span class="card__label">Featured look</span>
      <span class="card__name">${d.name}</span>
      <span class="card__blurb">${d.blurb}</span>
    `);

  const ringSvg = cardJoin.append("svg")
    .attr("class", "card__ring")
    .attr("viewBox", "0 0 100 100")
    .attr("preserveAspectRatio", "none")
    .attr("aria-hidden", "true");

  ringSvg.append("rect")
    .attr("x", 2)
    .attr("y", 2)
    .attr("width", 96)
    .attr("height", 96)
    .attr("rx", 10)
    .attr("fill", "none")
    .attr("stroke", "rgba(216, 179, 122, 0.68)")
    .attr("stroke-width", 0.7);

  function setSpotlight(node, event) {
    const bounds = node.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    node.style.setProperty("--spot-x", `${x}%`);
    node.style.setProperty("--spot-y", `${y}%`);
  }

  cardJoin
    .on("mouseenter", function (event, d) {
      updatePanel(d);
      setSpotlight(this, event);
      const card = d3.select(this);
      card.select(".card__ring")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .style("opacity", 1);
      card.select(".card__img")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .ease(d3.easeCubicOut)
        .style("transform", "scale(1.08)");
      card.select(".card__content")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .style("transform", "translateY(0)")
        .style("opacity", 1);
    })
    .on("mousemove", function (event) {
      setSpotlight(this, event);
    })
    .on("focus", function (_event, d) {
      updatePanel(d);
      this.style.setProperty("--spot-x", "55%");
      this.style.setProperty("--spot-y", "38%");
      const card = d3.select(this);
      card.select(".card__ring")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .style("opacity", 1);
      card.select(".card__img")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .ease(d3.easeCubicOut)
        .style("transform", "scale(1.08)");
      card.select(".card__content")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .style("transform", "translateY(0)")
        .style("opacity", 1);
    })
    .on("mouseleave blur", function () {
      const card = d3.select(this);
      card.select(".card__ring")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .style("opacity", this.dataset.active === "true" ? 0.7 : 0);
      card.select(".card__img")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .ease(d3.easeCubicOut)
        .style("transform", this.dataset.active === "true" ? "scale(1.04)" : "scale(1.01)");
      card.select(".card__content")
        .interrupt()
        .transition()
        .duration(panelDuration)
        .style("transform", this.dataset.active === "true" ? "translateY(0)" : "translateY(16px)")
        .style("opacity", 0.96);
    })
    .on("click", function (event, d) {
      event.preventDefault();
      updatePanel(d);
    });

  function animateCardsIn() {
    wrapperJoin
      .transition()
      .duration(cardEnterDuration)
      .delay((_, index) => index * 85)
      .ease(d3.easeCubicOut)
      .style("opacity", 1)
      .style("transform", "translateY(0)");
  }

  if (reducedMotion) {
    wrapperJoin.style("opacity", 1).style("transform", "translateY(0)");
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateCardsIn();
        obs.disconnect();
      }
    }, { threshold: 0.16 });
    observer.observe(gridEl);
  }

  updatePanel(data[0]);

  container.selectAll('.card[data-active="true"]')
    .select(".card__ring")
    .style("opacity", 0.7);
  container.selectAll('.card[data-active="true"]')
    .select(".card__img")
    .style("transform", "scale(1.04)");
  container.selectAll('.card[data-active="true"]')
    .select(".card__content")
    .style("transform", "translateY(0)")
    .style("opacity", 1);
})();
