import { jobData } from "./data"

// Export generateStaticParams function to pre-render all paths at build time
export async function generateStaticParams() {
  // Return an array of objects, each with the slug parameter
  return Object.keys(jobData).map((slug) => ({
    slug,
  }))
}
