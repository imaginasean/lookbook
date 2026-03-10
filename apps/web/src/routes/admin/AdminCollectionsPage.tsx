import { useEffect, useState } from "react"
import { useAuth0 } from "@auth0/auth0-react"
import {
  createAdminCollection,
  getAdminCollections,
  updateAdminCollection,
  type AdminCollection,
} from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function AdminCollectionsPage() {
  const { user, getAccessTokenSilently } = useAuth0()
  const [collections, setCollections] = useState<AdminCollection[]>([])
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: "",
    slug: "",
    subtitle: "",
    status: "DRAFT" as "DRAFT" | "PUBLISHED",
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const selectedCollection = collections.find((c) => c.id === selectedCollectionId) ?? null

  useEffect(() => {
    let cancelled = false
    getAccessTokenSilently()
      .then((token) => getAdminCollections(token))
      .then((data) => {
        if (!cancelled) setCollections(Array.isArray(data) ? data : [])
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load collections")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [getAccessTokenSilently])

  const handleSubmitCollection = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim()) {
      setSubmitError("Title is required.")
      return
    }

    setSubmitting(true)
    setSubmitError(null)

    try {
      const token = await getAccessTokenSilently()
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || undefined,
        subtitle: form.subtitle.trim() || undefined,
        status: form.status,
      }

      if (selectedCollectionId) {
        const updated = await updateAdminCollection(selectedCollectionId, payload, token)
        setCollections((prev) => prev.map((collection) => (collection.id === updated.id ? updated : collection)))
      } else {
        const created = await createAdminCollection(payload, token)
        setCollections((prev) => [created, ...prev])
      }

      setSelectedCollectionId(null)
      setForm({ title: "", slug: "", subtitle: "", status: "DRAFT" })
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Failed to save collection")
    } finally {
      setSubmitting(false)
    }
  }

  const handleSelectCollection = (collection: AdminCollection) => {
    setSelectedCollectionId(collection.id)
    setSubmitError(null)
    setForm({
      title: collection.title,
      slug: collection.slug,
      subtitle: collection.subtitle ?? "",
      status: collection.status,
    })
  }

  const handleCreateMode = () => {
    setSelectedCollectionId(null)
    setSubmitError(null)
    setForm({
      title: "",
      slug: "",
      subtitle: "",
      status: "DRAFT",
    })
  }

  return (
    <section className="section">
      <div className="shell">
        <div className="admin-layout">
          <div className="admin-card admin-card--list">
            <span className="eyebrow">Admin</span>
            <h1 className="section__title">Collections</h1>
            <p className="section__lede">Signed in as {user?.email ?? "admin"}</p>

            {loading && <p className="section__lede">Loading…</p>}
            {error && (
              <p className="section__lede" style={{ color: "var(--eclat-accent)" }}>
                {error}. Ensure the API is running and CORS allows this origin.
              </p>
            )}
            {!loading && !error && (
              <ul className="admin-collection-list">
                {collections.length === 0 ? (
                  <li className="admin-collection-item">
                    <span>No collections yet. Create your first collection on the right.</span>
                  </li>
                ) : (
                  collections.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        className={`admin-collection-item${selectedCollectionId === c.id ? " is-selected" : ""}`}
                        onClick={() => handleSelectCollection(c)}
                      >
                        <span>
                          {c.title} <small className="admin-collection-status">{c.status}</small>
                        </span>
                        <span className="admin-collection-slug">/{c.slug}</span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>

          <aside className="admin-card admin-card--create">
            <div className="admin-panel-header">
              <h2 className="admin-subtitle">
                {selectedCollection ? "Edit Collection" : "Create Collection"}
              </h2>
              {selectedCollection && (
                <Button type="button" variant="outline" className="admin-btn admin-create-new" onClick={handleCreateMode}>
                  Create new
                </Button>
              )}
            </div>
            <form className="admin-form" onSubmit={handleSubmitCollection}>
              <div className="admin-field">
                <Label htmlFor="collection-title" className="admin-label">
                  Title
                </Label>
                <Input
                  id="collection-title"
                  className="admin-input"
                  type="text"
                  value={form.title}
                  onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                  placeholder="Spring Summer 2027"
                  required
                />
              </div>

              <div className="admin-field">
                <Label htmlFor="collection-slug" className="admin-label">
                  Slug (optional)
                </Label>
                <Input
                  id="collection-slug"
                  className="admin-input"
                  type="text"
                  value={form.slug}
                  onChange={(event) => setForm((prev) => ({ ...prev, slug: event.target.value }))}
                  placeholder="spring-summer-2027"
                />
              </div>

              <div className="admin-field">
                <Label htmlFor="collection-subtitle" className="admin-label">
                  Subtitle (optional)
                </Label>
                <Input
                  id="collection-subtitle"
                  className="admin-input"
                  type="text"
                  value={form.subtitle}
                  onChange={(event) => setForm((prev) => ({ ...prev, subtitle: event.target.value }))}
                  placeholder="Motion, texture, and tailoring."
                />
              </div>

              <div className="admin-field">
                <Label htmlFor="collection-status" className="admin-label">
                  Status
                </Label>
                <Select
                  value={form.status}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, status: value as "DRAFT" | "PUBLISHED" }))
                  }
                >
                  <SelectTrigger id="collection-status" className="admin-input admin-select-trigger">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DRAFT">DRAFT</SelectItem>
                    <SelectItem value="PUBLISHED">PUBLISHED</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {submitError && (
                <p className="section__lede" style={{ color: "var(--eclat-accent)" }}>
                  {submitError}
                </p>
              )}
              <Button type="submit" variant="default" className="admin-btn admin-btn--primary" disabled={submitting}>
                {submitting
                  ? selectedCollection
                    ? "Saving…"
                    : "Creating…"
                  : selectedCollection
                    ? "Save changes"
                    : "Create collection"}
              </Button>
            </form>
          </aside>
        </div>
      </div>
    </section>
  )
}
