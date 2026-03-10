import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
import { Button } from "@/components/ui/button"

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
            <Button
              type="button"
              variant="default"
              className="admin-btn admin-btn--primary"
              onClick={() =>
                loginWithRedirect({
                  appState: { returnTo: "/admin/collections" },
                  authorizationParams: { screen_hint: "login" },
                })
              }
            >
              Log in
            </Button>
            <Button
              type="button"
              variant="outline"
              className="admin-btn"
              onClick={() =>
                loginWithRedirect({
                  appState: { returnTo: "/admin/collections" },
                  authorizationParams: { screen_hint: "signup" },
                })
              }
            >
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
