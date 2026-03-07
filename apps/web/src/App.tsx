import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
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

export default function App() {
  return (
    <BrowserRouter>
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
