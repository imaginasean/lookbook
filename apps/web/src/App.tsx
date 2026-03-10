import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
import { useEffect } from "react"
import { HomePage } from "@/routes/HomePage"
import { AdminLayout } from "@/routes/admin/AdminLayout"
import { AdminLoginPage } from "@/routes/admin/AdminLoginPage"
import { AdminCollectionsPage } from "@/routes/admin/AdminCollectionsPage"

function ProtectedAdmin({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth0()
  if (isLoading) return <div className="p-8 text-center">Loading…</div>
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />
  return <>{children}</>
}

function clearAuth0CachedTokens() {
  const prefixes = ["@@auth0spajs@@", "a0.spajs"]
  for (const storage of [window.localStorage, window.sessionStorage]) {
    const keysToDelete: string[] = []
    for (let i = 0; i < storage.length; i += 1) {
      const key = storage.key(i)
      if (!key) continue
      if (prefixes.some((prefix) => key.startsWith(prefix))) {
        keysToDelete.push(key)
      }
    }
    keysToDelete.forEach((key) => storage.removeItem(key))
  }
}

function AuthCallbackHandler() {
  const { handleRedirectCallback } = useAuth0()
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const hasAuthParams = params.has("code") && params.has("state")
    if (!hasAuthParams) return

    let cancelled = false
    handleRedirectCallback()
      .then((result) => {
        if (cancelled) return
        const returnTo =
          typeof result?.appState === "object" &&
          result.appState != null &&
          "returnTo" in result.appState
            ? String((result.appState as { returnTo?: string }).returnTo ?? "/admin/collections")
            : "/admin/collections"
        navigate(returnTo, { replace: true })
      })
      .catch((error: unknown) => {
        if (cancelled) return
        const message =
          error instanceof Error ? error.message : typeof error === "string" ? error : "Unknown auth error"
        const invalidRefreshToken =
          message.includes("invalid_grant") || message.toLowerCase().includes("invalid refresh token")

        if (invalidRefreshToken) {
          clearAuth0CachedTokens()
        }

        navigate("/admin/login", { replace: true })
      })

    return () => {
      cancelled = true
    }
  }, [handleRedirectCallback, navigate])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthCallbackHandler />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/collections" replace />} />
          <Route path="login" element={<AdminLoginPage />} />
          <Route
            path="collections"
            element={
              <ProtectedAdmin>
                <AdminCollectionsPage />
              </ProtectedAdmin>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
