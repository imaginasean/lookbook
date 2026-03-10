import { Outlet, Link, NavLink, useNavigate } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
import { Button } from "@/components/ui/button"

export function AdminLayout() {
  const { isAuthenticated, logout } = useAuth0()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout({ logoutParams: { returnTo: window.location.origin } })
    navigate("/admin/login")
  }

  return (
    <div className="editorial">
      <header className="topbar">
        <div className="topbar__inner">
          <Link to="/" className="brand">
            Eclat
          </Link>
          <nav className="topbar__nav" aria-label="Admin">
            <Link to="/#collection">Collection</Link>
            <Link to="/#craft">Craft</Link>
            <Link to="/#lookbook">Lookbook</Link>
            <NavLink
              to={isAuthenticated ? "/admin/collections" : "/admin/login"}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              Admin
            </NavLink>
            {isAuthenticated && (
              <Button type="button" variant="outline" className="admin-btn" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
