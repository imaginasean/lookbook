import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Auth0Provider } from "@auth0/auth0-react"
import { Toaster } from "sonner"
import "./index.css"
import "./styles/editorial.css"
import App from "./App.tsx"

const domain = import.meta.env.VITE_AUTH0_DOMAIN ?? "erins-lookbook.us.auth0.com"
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID ?? "SWuxXFH5zjBolOb0wLny2HmEzQk6kVtz"
const audience = import.meta.env.VITE_AUTH0_AUDIENCE

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      cacheLocation="localstorage"
      useRefreshTokens
      useRefreshTokensFallback
      skipRedirectCallback
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience,
        scope: "openid profile email offline_access",
      }}
    >
      <App />
      <Toaster position="top-center" richColors />
    </Auth0Provider>
  </StrictMode>
)
