const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3000"

function getApiUrl(path: string): string {
  return `${API_BASE}${path}`
}

async function request<T>(
  path: string,
  options: { token?: string; method?: string; body?: unknown } = {}
): Promise<T> {
  const { token, method = "GET", body } = options
  const url = getApiUrl(path)
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }
  if (token) headers["Authorization"] = `Bearer ${token}`

  let res: Response
  try {
    res = await fetch(url, {
      method,
      headers,
      body: body != null ? JSON.stringify(body) : undefined,
    })
  } catch (e) {
    if (e instanceof TypeError && (e.message === "Failed to fetch" || e.message.includes("NetworkError"))) {
      throw new Error(`Cannot reach the API at ${url}. Ensure the API is running (e.g. \`docker compose up\` or \`npm run dev\` in apps/api) and that CORS allows this origin.`)
    }
    throw e
  }
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `HTTP ${res.status}`)
  }
  if (res.status === 204 || res.headers.get("content-length") === "0") {
    return undefined as T
  }
  return res.json() as Promise<T>
}

export interface PublicLook {
  id: string
  slug: string
  title: string
  summary: string | null
  stylingNote: string | null
  sortOrder: number
  heroImageUrl: string | null
  heroImageAlt: string | null
  palette: string | null
  materials: string | null
  priceCue: string | null
}

export interface PublicCollection {
  id: string
  slug: string
  title: string
  subtitle: string | null
  looks: PublicLook[]
}

export interface AdminCollection {
  id: string
  slug: string
  title: string
  subtitle: string | null
  description: string | null
  season: string | null
  status: "DRAFT" | "PUBLISHED"
  updatedAt: string
}

export interface CreateAdminCollectionInput {
  title: string
  slug?: string
  subtitle?: string
  description?: string
  season?: string
  status?: "DRAFT" | "PUBLISHED"
}

export interface UpdateAdminCollectionInput {
  title: string
  slug?: string
  subtitle?: string
  description?: string
  season?: string
  status: "DRAFT" | "PUBLISHED"
}

export async function getCollections(token?: string) {
  return request<PublicCollection[]>("/api/collections", { token })
}

export async function getPublicCollections(): Promise<PublicCollection[]> {
  return request<PublicCollection[]>("/api/collections")
}

export async function getAdminCollections(token: string): Promise<AdminCollection[]> {
  return request<AdminCollection[]>("/api/admin/collections", { token })
}

export async function createAdminCollection(
  input: CreateAdminCollectionInput,
  token: string
): Promise<AdminCollection> {
  return request<AdminCollection>("/api/admin/collections", {
    method: "POST",
    body: input,
    token,
  })
}

export async function updateAdminCollection(
  id: string,
  input: UpdateAdminCollectionInput,
  token: string
): Promise<AdminCollection> {
  return request<AdminCollection>(`/api/admin/collections/${id}`, {
    method: "PATCH",
    body: input,
    token,
  })
}
