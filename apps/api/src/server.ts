import "dotenv/config"
import Fastify from "fastify"
import cors from "@fastify/cors"
import sensible from "@fastify/sensible"
import { z } from "zod"
import { prisma } from "./lib/prisma.js"

const app = Fastify({ logger: true })

await app.register(cors, {
  origin: process.env.WEB_ORIGIN ?? "http://localhost:5173",
  credentials: true,
  methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
})
await app.register(sensible)

app.get("/health", async () => ({ ok: true }))

const createCollectionSchema = z.object({
  title: z.string().min(1).max(120),
  slug: z.string().trim().min(1).max(120).optional(),
  subtitle: z.string().max(200).optional(),
  description: z.string().max(5000).optional(),
  season: z.string().max(120).optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
})

const updateCollectionSchema = z.object({
  title: z.string().min(1).max(120),
  slug: z.string().trim().min(1).max(120).optional(),
  subtitle: z.string().max(200).optional(),
  description: z.string().max(5000).optional(),
  season: z.string().max(120).optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]),
})

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

const adminCollectionSelect = {
  id: true,
  slug: true,
  title: true,
  subtitle: true,
  description: true,
  season: true,
  status: true,
  updatedAt: true,
} as const

app.get("/api/collections", async (request, reply) => {
  const published = await prisma.collection.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    include: {
      looks: {
        where: { status: "PUBLISHED" },
        orderBy: { sortOrder: "asc" },
        include: { articles: { include: { weatherProfile: true } } },
      },
    },
  })
  return reply.send(published)
})

app.get("/api/admin/collections", async (request, reply) => {
  const collections = await prisma.collection.findMany({
    orderBy: { updatedAt: "desc" },
    select: adminCollectionSelect,
  })
  return reply.send(collections)
})

app.post("/api/admin/collections", async (request, reply) => {
  const parsed = createCollectionSchema.safeParse(request.body)
  if (!parsed.success) {
    return reply.badRequest(parsed.error.issues.map((issue) => issue.message).join(", "))
  }

  const data = parsed.data
  const resolvedSlug = slugify(data.slug ?? data.title)
  if (!resolvedSlug) {
    return reply.badRequest("Collection slug cannot be empty.")
  }

  const existing = await prisma.collection.findUnique({ where: { slug: resolvedSlug } })
  if (existing) {
    return reply.conflict("A collection with that slug already exists.")
  }

  const created = await prisma.collection.create({
    data: {
      title: data.title,
      slug: resolvedSlug,
      subtitle: data.subtitle ?? null,
      description: data.description ?? null,
      season: data.season ?? null,
      status: data.status,
      publishedAt: data.status === "PUBLISHED" ? new Date() : null,
    },
    select: adminCollectionSelect,
  })

  return reply.code(201).send(created)
})

app.patch("/api/admin/collections/:id", async (request, reply) => {
  const paramsSchema = z.object({ id: z.string().min(1) })
  const parsedParams = paramsSchema.safeParse(request.params)
  if (!parsedParams.success) {
    return reply.badRequest("Invalid collection id.")
  }

  const parsedBody = updateCollectionSchema.safeParse(request.body)
  if (!parsedBody.success) {
    return reply.badRequest(parsedBody.error.issues.map((issue) => issue.message).join(", "))
  }

  const id = parsedParams.data.id
  const data = parsedBody.data
  const resolvedSlug = slugify(data.slug ?? data.title)
  if (!resolvedSlug) {
    return reply.badRequest("Collection slug cannot be empty.")
  }

  const existingCollection = await prisma.collection.findUnique({ where: { id } })
  if (!existingCollection) {
    return reply.notFound("Collection not found.")
  }

  const slugConflict = await prisma.collection.findFirst({
    where: {
      slug: resolvedSlug,
      id: { not: id },
    },
    select: { id: true },
  })
  if (slugConflict) {
    return reply.conflict("A collection with that slug already exists.")
  }

  const updated = await prisma.collection.update({
    where: { id },
    data: {
      title: data.title,
      slug: resolvedSlug,
      subtitle: data.subtitle ?? null,
      description: data.description ?? null,
      season: data.season ?? null,
      status: data.status,
      publishedAt:
        data.status === "PUBLISHED"
          ? existingCollection.publishedAt ?? new Date()
          : null,
    },
    select: adminCollectionSelect,
  })

  return reply.send(updated)
})

const host = process.env.HOST ?? "0.0.0.0"
const port = parseInt(process.env.PORT ?? "3000", 10)

try {
  await app.listen({ host, port })
  console.log(`API listening at http://${host}:${port}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
