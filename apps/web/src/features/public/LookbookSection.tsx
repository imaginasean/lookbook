import { useEffect, useState, useCallback } from "react"
import type { PublicLook } from "@/lib/api"
import { getPublicCollections } from "@/lib/api"

const FALLBACK_LOOK_IMAGE =
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"

export function LookbookSection() {
  const [looks, setLooks] = useState<PublicLook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    getPublicCollections()
      .then((collections) => {
        const allLooks = collections.flatMap((c) => c.looks)
        setLooks(allLooks)
        if (allLooks.length > 0) setSelectedId((prev) => (prev && allLooks.some((l) => l.id === prev) ? prev : allLooks[0].id))
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false))
  }, [])

  const activeId = hoveredId ?? selectedId
  const selectedLook = looks.find((l) => l.id === activeId) ?? looks[0]

  const handlePointerMove = useCallback((e: React.PointerEvent, node: HTMLAnchorElement) => {
    const rect = node.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    node.style.setProperty("--spot-x", `${x}%`)
    node.style.setProperty("--spot-y", `${y}%`)
  }, [])

  if (error) {
    return (
      <section className="section" id="lookbook">
        <div className="shell">
          <div className="section__header">
            <h2 className="section__title">Lookbook</h2>
          </div>
          <p className="section__lede" style={{ color: "var(--eclat-accent)" }}>{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="section" id="lookbook">
      <div className="shell">
        <div className="section__header">
          <div>
            <span className="eyebrow">Curated edit</span>
            <h2 className="section__title">The looks that define the season.</h2>
          </div>
          <p className="section__lede">
            Hover or focus any card to surface a richer story, materials, and styling note. The grid and the feature panel stay in sync.
          </p>
        </div>

        <div className="lookbook-layout">
          <div className="lookbook" aria-label="Lookbook grid">
            {loading ? (
              <p className="section__lede" style={{ gridColumn: "1 / -1" }}>Loading looks…</p>
            ) : (
              looks.map((look) => (
                <div key={look.id} className="card-wrapper">
                  <a
                    href="#selected-look"
                    className="card"
                    data-active={activeId === look.id ? "true" : "false"}
                    aria-label={`View ${look.title}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setSelectedId(look.id)
                    }}
                    onPointerEnter={() => setHoveredId(look.id)}
                    onPointerLeave={() => setHoveredId(null)}
                    onPointerMove={(e) => handlePointerMove(e, e.currentTarget)}
                    onFocus={() => setHoveredId(look.id)}
                    onBlur={() => setHoveredId(null)}
                  >
                    <div className="card__img-container">
                      <div
                        className="card__img"
                        style={{
                          backgroundImage: `url("${look.heroImageUrl ?? FALLBACK_LOOK_IMAGE}")`,
                        }}
                      />
                    </div>
                    <div className="card__veil" />
                    <div className="card__overlay">
                      <div className="card__topline">
                        <span>Look {look.sortOrder + 1}</span>
                        <span className="card__pill">{look.title}</span>
                      </div>
                      <div className="card__content">
                        <span className="card__label">Featured look</span>
                        <span className="card__name">{look.title}</span>
                        <span className="card__blurb">{look.summary ?? ""}</span>
                      </div>
                    </div>
                  </a>
                </div>
              ))
            )}
          </div>

          <aside id="selected-look" className="selection-panel" aria-live="polite">
            {selectedLook ? (
              <>
                <div className="selection-panel__media">
                  <img
                    src={selectedLook.heroImageUrl ?? FALLBACK_LOOK_IMAGE}
                    alt={selectedLook.heroImageAlt ?? selectedLook.title}
                    onError={(event) => {
                      if (event.currentTarget.src !== FALLBACK_LOOK_IMAGE) {
                        event.currentTarget.src = FALLBACK_LOOK_IMAGE
                      }
                    }}
                  />
                  <div className="selection-panel__badge">Look {selectedLook.sortOrder + 1}</div>
                </div>
                <div className="selection-panel__body">
                  <span className="selection-panel__eyebrow">{selectedLook.title}</span>
                  <h3 className="selection-panel__title">{selectedLook.title}</h3>
                  <p className="selection-panel__description">{selectedLook.summary ?? ""}</p>
                  <div className="selection-panel__meta">
                    <div>
                      <small>Palette</small>
                      <strong>{selectedLook.palette ?? "—"}</strong>
                    </div>
                    <div>
                      <small>Materials</small>
                      <strong>{selectedLook.materials ?? "—"}</strong>
                    </div>
                    <div>
                      <small>Styling note</small>
                      <strong>{selectedLook.stylingNote ?? "—"}</strong>
                    </div>
                    <div>
                      <small>Price cue</small>
                      <strong>{selectedLook.priceCue ?? "—"}</strong>
                    </div>
                  </div>
                  <a className="btn-editorial btn-editorial--primary" href="#collection">
                    Book the preview
                  </a>
                </div>
              </>
            ) : (
              <div className="selection-panel__body">
                <span className="selection-panel__eyebrow">—</span>
                <h3 className="selection-panel__title">Select a look</h3>
                <p className="selection-panel__description">Choose a look from the grid to see details here.</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
