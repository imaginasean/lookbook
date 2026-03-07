import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"

export function AdminLoginPage() {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate("/admin/collections", { replace: true })
    }
  }, [isLoading, isAuthenticated, navigate])

  if (isLoading) {
    return (
      <section className="section">
        <div className="shell">
          <p className="section__lede">Loading…</p>
        </div>
      </section>
    )
  }

  if (isAuthenticated) {
    return null
  }

  return (
    <section className="section">
      <div className="shell">
        <div className="admin-card">
          <span className="eyebrow">Admin access</span>
          <h1 className="section__title">Admin sign in</h1>
          <p className="section__lede">
            Sign in with Auth0 to manage collections, looks, and articles.
          </p>
          <div className="admin-actions">
            <button
              type="button"
              className="btn-editorial btn-editorial--primary"
              onClick={() =>
                loginWithRedirect({
                  authorizationParams: { screen_hint: "login" },
                })
              }
            >
              Log in
            </button>
            <button
              type="button"
              className="btn-editorial"
              onClick={() =>
                loginWithRedirect({
                  authorizationParams: { screen_hint: "signup" },
                })
              }
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
