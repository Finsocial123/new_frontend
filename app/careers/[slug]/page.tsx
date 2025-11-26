import { Footer } from "@/components/footer"
import { jobData } from "./data"
import JobDetailClient from "./JobDetailClient"


// Make sure you have a generateStaticParams function for production builds
export async function generateStaticParams() {
  // Return all possible slug values for your career pages
  return [
    { slug: 'project-manager' },
    { slug: 'ai-intern' },
    { slug: 'ai-engineer' },
    { slug: 'blockchain-senior-developer' },
    { slug: 'ai-senior-developer' },
    { slug: 'devops-engineer' },
    { slug: 'react-senior-developer' },
    { slug: 'app-developer' },
    // Add any other job slugs you have
  ]
}

// Server component that passes job data to client component
export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const job = jobData[params.slug as keyof typeof jobData]
  
  // Handle if job doesn't exist
  if (!job) {
    return <JobDetailClient jobData={null} slug={params.slug} />
  }
  
  return (
    <>
      <JobDetailClient jobData={job} slug={params.slug} />
      <Footer/>
    </>
  )


  
}

