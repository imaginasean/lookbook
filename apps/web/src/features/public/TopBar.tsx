import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const SECTION_IDS = ["collection", "craft", "lookbook"] as const

export function TopBar() {
  const [activeSection, setActiveSection] = useState<(typeof SECTION_IDS)[number]>("collection")

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const readClosestSection = () => {
      const topAnchor = 110
      let next: (typeof SECTION_IDS)[number] = "collection"
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id)
        if (!section) continue
        if (section.getBoundingClientRect().top <= topAnchor) next = id
      }
      setActiveSection((prev) => (prev === next ? prev : next))
    }

    const observer = new IntersectionObserver(
      () => {
        readClosestSection()
      },
      {
        root: null,
        rootMargin: "-110px 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    )

    sections.forEach((section) => observer.observe(section))
    readClosestSection()
    window.addEventListener("hashchange", readClosestSection)

    return () => {
      observer.disconnect()
      window.removeEventListener("hashchange", readClosestSection)
    }
  }, [])

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link className="brand" to="/">
          Eclat
        </Link>
        <nav className="topbar__nav" aria-label="Primary">
          <a
            href="#collection"
            className={activeSection === "collection" ? "is-active" : undefined}
            aria-current={activeSection === "collection" ? "page" : undefined}
          >
            Collection
          </a>
          <a
            href="#craft"
            className={activeSection === "craft" ? "is-active" : undefined}
            aria-current={activeSection === "craft" ? "page" : undefined}
          >
            Craft
          </a>
          <a
            href="#lookbook"
            className={activeSection === "lookbook" ? "is-active" : undefined}
            aria-current={activeSection === "lookbook" ? "page" : undefined}
          >
            Lookbook
          </a>
          <Link to="/admin/login">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
