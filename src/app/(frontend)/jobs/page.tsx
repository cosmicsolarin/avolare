import React, { Suspense } from 'react'
import { JobsPageClient } from '@/components/JobsClient'
import { Skeleton } from '@/components/ui/skeleton'

// --- HELPER: Page Loading Skeleton ---
// This provides a fallback while the client component and its dependencies load
const PageLoadingSkeleton = () => (
  <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    {/* Page Header Skeleton */}
    <div className="mb-8 p-4">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="mt-4 h-5 w-1/2" />
    </div>
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Filters Sidebar Skeleton */}
      <aside className="lg:col-span-3">
        <Skeleton className="h-[500px] w-full rounded-xl" />
      </aside>
      {/* Job List Skeleton */}
      <div className="lg:col-span-9 space-y-4">
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    </div>
  </div>
)

export default function JobsPage() {
  return (
    // Suspense is required for useSearchParams in the client component
    <Suspense fallback={<PageLoadingSkeleton />}>
      <JobsPageClient />
    </Suspense>
  )
}
