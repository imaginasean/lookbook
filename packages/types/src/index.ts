export type PublishStatus = "DRAFT" | "PUBLISHED"

export interface MediaAsset {
  id: string
  url: string
  altText: string
  blobName: string
  mimeType: string
  fileSizeBytes: number
  width: number | null
  height: number | null
}

export interface WeatherProfile {
  id: string
  temperatureMinF: number
  temperatureMaxF: number
  precipitationOk: boolean
  windOk: boolean
  humidityNotes: string
  occasionNotes: string
}

export interface Article {
  id: string
  lookId: string
  name: string
  category: string
  colorPalette: string
  material: string
  layerType: string
  notes: string
  imageUrl: string
  imageAlt: string
  weatherProfile?: WeatherProfile | null
}

export interface Look {
  id: string
  collectionId: string
  slug: string
  title: string
  summary: string
  stylingNote: string
  sortOrder: number
  heroImageUrl: string
  heroImageAlt: string
  status: PublishStatus
  articles: Article[]
}

export interface Collection {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  season: string
  heroImageUrl: string
  heroImageAlt: string
  status: PublishStatus
  looks: Look[]
}

export interface DashboardSummary {
  collectionCount: number
  lookCount: number
  articleCount: number
  publishedCollectionCount: number
}
