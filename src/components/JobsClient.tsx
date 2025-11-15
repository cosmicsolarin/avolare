'use client'

import React from 'react'
// 1. Import useSearchParams
import { useSearchParams } from 'next/navigation'

// 2. Fix broken import paths
import { JobCard } from './JobsCard'
import { JobFilters } from './JobsFilter'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

// --- CONFIGURATION ---
const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'

// --- TYPESCRIPT TYPES ---
export interface Job {
  id: string
  designation: string
  companyName: string
  location: string
  country: string
  tags?: ('full-time' | 'remote' | 'contract' | 'visa-sponsored')[]
  processingTime?: string // e.g., '1-2 weeks'
  description?: string
  featured?: boolean
  createdAt: string
  updatedAt: string
}

export interface JobFiltersState {
  title: string
  country: string
  designation: string
  processingTime: 'all' | 'under-1-week' | '1-2-weeks' | '2-plus-weeks'
}

interface PayloadJobsResponse {
  docs: Job[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  pagingCounter: number
  hasPrevPage: boolean
  hasNextPage: boolean
}

// --- HELPER: Job Loading Skeletons ---
const JobLoadingSkeleton = () => (
  <div className="flex w-full flex-col gap-6 overflow-hidden rounded-xl border p-6 sm:flex-row">
    <Skeleton className="h-16 w-16 rounded-lg sm:h-12 sm:w-12" />
    <div className="flex-1 space-y-3">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-24 rounded-full" />
      </div>
    </div>
    <div className="flex w-full items-end justify-end sm:w-auto">
      <Skeleton className="h-10 w-full sm:w-28" />
    </div>
  </div>
)

// --- The main Jobs Page component ---
export function JobsPageClient() {
  // 3. Get search params from URL
  const searchParams = useSearchParams()

  // --- STATE ---
  const [allJobs, setAllJobs] = React.useState<Job[]>([])
  const [filteredJobs, setFilteredJobs] = React.useState<Job[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  // 4. Set initial filter state from URL search params
  const [filters, setFilters] = React.useState<JobFiltersState>(() => {
    const designation = searchParams.get('designation')
    const country = searchParams.get('country')

    return {
      title: '',
      country: country ? country.toLowerCase() : 'all',
      designation: designation ? designation.toLowerCase() : 'all',
      processingTime: 'all',
    }
  })
  const [sortBy, setSortBy] = React.useState('most-recent')

  // --- DATA FETCHING ---
  React.useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true)
      setError(null)
      try {
        // Fetch all jobs (limit=100 is just an example, adjust as needed)
        const response = await fetch(`${PAYLOAD_API_URL}/api/jobs?limit=100`)
        if (!response.ok) {
          throw new Error('Failed to fetch jobs from Payload')
        }
        const data: PayloadJobsResponse = await response.json()
        setAllJobs(data.docs)
        // Note: The filter logic will run in the next useEffect and apply the initial filters
      } catch (err: any) {
        setError(err.message || 'An unknown error occurred')
      } finally {
        setIsLoading(false)
      }
    }
    fetchJobs()
  }, [])

  // --- FILTERING & SORTING LOGIC ---
  React.useEffect(() => {
    let jobs = [...allJobs]

    // 1. Filter
    jobs = jobs.filter((job) => {
      const titleLower = filters.title.toLowerCase()
      const matchesTitle =
        filters.title === '' ||
        job.designation.toLowerCase().includes(titleLower) ||
        job.companyName.toLowerCase().includes(titleLower)

      const countryLower = filters.country.toLowerCase()
      const matchesCountry =
        filters.country === 'all' ||
        job.country.toLowerCase().includes(countryLower) ||
        job.location.toLowerCase().includes(countryLower) // Now checks location too

      const designationLower = filters.designation.toLowerCase()
      const matchesDesignation =
        filters.designation === 'all' || job.designation.toLowerCase().includes(designationLower)

      const matchesProcessingTime =
        filters.processingTime === 'all' || job.processingTime === filters.processingTime

      return matchesTitle && matchesCountry && matchesDesignation && matchesProcessingTime
    })

    // 2. Sort
    if (sortBy === 'most-recent') {
      jobs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }
    // Add other sort options here if needed, e.g., 'most-relevant'

    setFilteredJobs(jobs)
  }, [filters, allJobs, sortBy])

  // --- UNIQUE FILTER OPTIONS ---
  // Memoize getting unique values from all jobs for filter dropdowns
  const { countries, designations, processingTimes } = React.useMemo(() => {
    const countrySet = new Set<string>()
    const designationSet = new Set<string>()
    const processingTimeSet = new Set<string>()

    allJobs.forEach((job) => {
      if (job.country) countrySet.add(job.country)
      if (job.designation) designationSet.add(job.designation)
      if (job.processingTime) processingTimeSet.add(job.processingTime)
    })

    return {
      countries: Array.from(countrySet).sort(),
      designations: Array.from(designationSet).sort(),
      processingTimes: Array.from(processingTimeSet).sort(),
    }
  }, [allJobs])

  // --- RENDER ---
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 p-4 md:flex-row md:items-center">
        <div className="flex min-w-72 flex-col gap-3">
          <h1 className="text-4xl font-black leading-tight tracking-tighter">
            Find Your Next Opportunity
          </h1>
          <p className="text-base text-muted-foreground">
            Browse and filter through {allJobs.length > 0 ? `${allJobs.length}+` : ''} job
            vacancies.
          </p>
        </div>
        {/* Search Bar (for mobile) */}
        <div className="relative md:hidden">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Job title, company..."
            className="h-12 w-full rounded-lg border bg-background pl-11 pr-4"
            value={filters.title}
            onChange={(e) => setFilters((prev) => ({ ...prev, title: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-3">
          <JobFilters
            filters={filters}
            onFilterChange={setFilters}
            uniqueCountries={countries}
            uniqueDesignations={designations}
            uniqueProcessingTimes={processingTimes}
            className="sticky top-24" // Makes the filter bar stick on scroll
          />
        </aside>

        {/* Job List */}
        <div className="lg:col-span-9">
          <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-lg font-bold">Showing {filteredJobs.length} jobs</p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="most-recent">Most Recent</SelectItem>
                  <SelectItem value="most-relevant" disabled>
                    Most Relevant
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              // Show skeletons while loading
              <>
                <JobLoadingSkeleton />
                <JobLoadingSkeleton />
                <JobLoadingSkeleton />
              </>
            ) : error ? (
              // Show error message
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : filteredJobs.length === 0 ? (
              // Show no results message
              <Card className="flex h-60 flex-col items-center justify-center gap-4 p-6 text-center">
                <h3 className="text-xl font-semibold">No jobs found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters or clearing them to see all available jobs.
                </p>
                <Button
                  variant="outline"
                  onClick={() =>
                    setFilters({
                      title: '',
                      country: 'all',
                      designation: 'all',
                      processingTime: 'all',
                    })
                  }
                >
                  Clear All Filters
                </Button>
              </Card>
            ) : (
              // Show job list
              filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
            )}
          </div>

          {/* Pagination (Static Example) */}
          <nav aria-label="Pagination" className="mt-8 flex items-center justify-center">
            {/* Pagination controls would go here */}
          </nav>
        </div>
      </div>
    </div>
  )
}
