export function HeroSection() {
  return (
    <section className="hero" id="collection">
      <div className="hero__gradient" aria-hidden="true" />
      <div className="hero__shell">
        <div className="hero__content">
          <span className="eyebrow">Spring Summer 2026</span>
          <h1 className="hero__title">Motion, texture, and tailoring.</h1>
          <p className="hero__copy">
            A fashion landing page built like an editorial spread: cinematic imagery, tactile type,
            and motion that feels fluid, precise, and luxuriously restrained.
          </p>
          <div className="hero__actions">
            <a className="btn-editorial btn-editorial--primary" href="#lookbook">
              Explore the drop
            </a>
            <a className="btn-editorial" href="#craft">
              See the craft notes
            </a>
          </div>
          <div className="hero__metrics" aria-label="Collection metrics">
            <div className="metric">
              <span className="metric__value">28</span>
              <span className="metric__label">Looks curated</span>
            </div>
            <div className="metric">
              <span className="metric__value">4</span>
              <span className="metric__label">Signature palettes</span>
            </div>
            <div className="metric">
              <span className="metric__value">96h</span>
              <span className="metric__label">Prototype turnaround</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="floating-note floating-note--one">
            <small>Studio direction</small>
            <p>Warm neutrals, liquid gold accents, and subtle motion that frames the product.</p>
          </div>

          <article className="hero-card">
            <img
              className="hero-card__image"
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
              alt="Fashion model in an editorial studio pose"
            />
            <div className="hero-card__caption">
              <small>Featured look</small>
              <p>Sharp silhouette, soft drape, and a visual system designed to feel alive without overpowering the collection.</p>
            </div>
          </article>

          <div className="floating-note floating-note--two">
            <small>Interaction</small>
            <p>Hover a look to update the editorial side panel and spotlight the product story.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
