import { prisma } from "../src/lib/prisma.js"

const STATIC_LOOKS = [
  {
    slug: "satin-departure",
    title: "Satin Departure",
    summary: "Liquid satin, clean shoulders, and a silhouette that catches light like a moving spotlight.",
    stylingNote: "Pair with tonal heels and almost no jewelry.",
    palette: "Espresso / Champagne",
    materials: "Satin twill / sheer knit",
    priceCue: "$640 cue",
    sortOrder: 0,
    heroImageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "Satin Departure",
  },
  {
    slug: "tailored-light",
    title: "Tailored Light",
    summary: "A relaxed blazer and fluid trouser combination that feels polished without losing movement.",
    stylingNote: "Designed for long vertical lines and a quiet finish.",
    palette: "Stone / Ink",
    materials: "Wool blend / matte viscose",
    priceCue: "$720 cue",
    sortOrder: 1,
    heroImageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "Tailored Light",
  },
  {
    slug: "gallery-walk",
    title: "Gallery Walk",
    summary: "Architectural outerwear with a refined edge, ideal for campaign imagery and street-level editorial shots.",
    stylingNote: "Ground with clean accessories and sharp boots.",
    palette: "Coal / Camel",
    materials: "Brushed wool / leather trim",
    priceCue: "$890 cue",
    sortOrder: 2,
    heroImageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "Gallery Walk",
  },
  {
    slug: "after-hours-silk",
    title: "After Hours Silk",
    summary: "Minimal lines and reflective fabric create a look that reads romantic and modern at the same time.",
    stylingNote: "Let the texture do the talking.",
    palette: "Bronze / Noir",
    materials: "Silk satin / fine jersey",
    priceCue: "$580 cue",
    sortOrder: 3,
    heroImageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "After Hours Silk",
  },
  {
    slug: "weekend-atelier",
    title: "Weekend Atelier",
    summary: "Easy tailoring and tactile fabric give this look a high-low balance that feels instantly wearable.",
    stylingNote: "Style with oversized eyewear and a structured tote.",
    palette: "Oat / Walnut",
    materials: "Cotton linen / soft twill",
    priceCue: "$460 cue",
    sortOrder: 4,
    heroImageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "Weekend Atelier",
  },
  {
    slug: "monochrome-tempo",
    title: "Monochrome Tempo",
    summary: "Sculpted shape and a dark palette create a campaign-ready finish with bold contrast and presence.",
    stylingNote: "Keep the framing clean and the movement slow.",
    palette: "Black / Smoke",
    materials: "Crepe / polished leather",
    priceCue: "$760 cue",
    sortOrder: 5,
    heroImageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
    heroImageAlt: "Monochrome Tempo",
  },
]

async function main() {
  await prisma.weatherProfile.deleteMany()
  await prisma.article.deleteMany()
  await prisma.look.deleteMany()
  await prisma.collection.deleteMany()

  const collection = await prisma.collection.create({
    data: {
      slug: "spring-summer-2026",
      title: "Spring Summer 2026",
      subtitle: "Motion, texture, and tailoring.",
      description: "A fashion landing built like an editorial spread: cinematic imagery, tactile type, and motion that feels fluid, precise, and luxuriously restrained.",
      season: "Spring Summer 2026",
      heroImageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
      heroImageAlt: "Featured look",
      status: "PUBLISHED",
      publishedAt: new Date(),
    },
  })

  for (const look of STATIC_LOOKS) {
    await prisma.look.create({
      data: {
        collectionId: collection.id,
        ...look,
        status: "PUBLISHED",
      },
    })
  }

  console.log("Seed complete.")
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
    process.exit(1)
  })
