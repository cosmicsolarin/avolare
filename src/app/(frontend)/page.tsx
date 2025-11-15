'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, MapPin, Briefcase, Plane, AlertCircle, Building } from 'lucide-react'

// --- IMPORT SHADCN/UI COMPONENTS ---
// Using the @/ alias as defined in your tsconfig.json
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

// --- IMPORT YOUR REUSABLE JOB CARD ---
import { JobCard, Job } from '@/components/JobsCard' // Re-using the Job type
import AboutPage from './about/page'
import Image from 'next/image'

// --- CONFIGURATION ---
const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'

// --- The main Homepage component ---
export default function HomePage() {
  const router = useRouter()

  // --- STATE ---
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // State for hero search dropdowns
  const [searchDesignation, setSearchDesignation] = useState('all')
  const [searchCountry, setSearchCountry] = useState('all')

  // State for populating dropdowns
  const [uniqueDesignations, setUniqueDesignations] = useState<string[]>([])
  const [uniqueCountries, setUniqueCountries] = useState<string[]>([])

  // --- DATA FETCHING ---
  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/jobs?limit=100`)
        if (!response.ok) {
          throw new Error('Failed to fetch jobs from Payload')
        }
        const data = await response.json()
        const allJobs: Job[] = data.docs || []

        // --- Logic for Featured Jobs ---
        // 1. Separate featured and non-featured jobs
        const featuredJobs = allJobs.filter((job: Job) => job.featured)
        const notFeaturedJobs = allJobs.filter((job: Job) => !job.featured)

        // 2. Shuffle the non-featured jobs to show random ones
        const shuffledNotFeatured = notFeaturedJobs.sort(() => 0.5 - Math.random())

        // 3. Combine them, prioritizing featured, and take the first 6
        const jobsToShow = [...featuredJobs, ...shuffledNotFeatured].slice(0, 6)
        setJobs(jobsToShow)

        // --- Populate Filters ---
        const designationSet = new Set<string>(
          allJobs.map((job: Job) => job.designation).filter(Boolean),
        )
        const countrySet = new Set<string>(allJobs.map((job: Job) => job.country).filter(Boolean))

        setUniqueDesignations(Array.from(designationSet).sort())
        setUniqueCountries(Array.from(countrySet).sort())
      } catch (err: any) {
        setError(err.message || 'An unknown error occurred')
      } finally {
        setIsLoading(false)
      }
    }
    fetchJobs()
  }, [])

  // --- HERO SEARCH HANDLER ---
  const handleSearch = () => {
    const query = new URLSearchParams()
    if (searchDesignation !== 'all') {
      query.set('designation', searchDesignation)
    }
    if (searchCountry !== 'all') {
      query.set('country', searchCountry)
    }
    // Navigate to the jobs page with the selected filters
    router.push(`/jobs?${query.toString()}`)
  }

  // --- RENDER ---
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="absolute inset-0 bg-white" />
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Hero Text Content */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-5xl lg:text-6xl">
              Find a Job With Your Interests and Abilities
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground lg:max-w-none">
              Find jobs that match your interests with Avolare. We provide the place to find your
              dreams and reach your destination.
            </p>
            <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
              <Link href="/jobs">Get Started</Link>
            </Button>

            {/* Hero Search Bar */}
            <div className="mt-12 w-full rounded-lg border bg-card p-4 shadow-lg">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {/* Job Title Select */}
                <Select value={searchDesignation} onValueChange={setSearchDesignation}>
                  <SelectTrigger className="h-12 w-full">
                    <Briefcase className="mr-2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Job title" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Job Titles</SelectItem>
                    {uniqueDesignations.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Location Select */}
                <Select value={searchCountry} onValueChange={setSearchCountry}>
                  <SelectTrigger className="h-12 w-full">
                    <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="District, City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {uniqueCountries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Search Button */}
                <Button size="lg" className="h-12 w-full" onClick={handleSearch}>
                  <Search className="mr-2 h-5 w-5" />
                  Search
                </Button>
              </div>
            </div>
          </div>

          {/* Hero Illustration / Image */}
          <div className="hidden items-center justify-center lg:flex">
            <div className="relative h-full w-full max-w-md">
              {/* <div className="absolute -left-16 -top-16 h-32 w-32 rounded-full bg-primary/10" /> */}
              {/* <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-secondary/10" /> */}
              <div className="relative flex w-auto h-full items-center justify-center rounded-2xl p-8 ">
                {/* This is the placeholder for the illustration */}
                <Image
                  alt="homecover"
                  src={'/home.png'}
                  fill
                  className="relative h-screen aspect-[16/9] scale-[1.5]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black tracking-tighter sm:text-4xl">
              Featured Job Openings
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Here are some of the top opportunities available right now.
            </p>
          </div>

          {/* Job List Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {isLoading ? (
              // Skeletons
              [...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-[200px] w-full rounded-xl" />
              ))
            ) : error ? (
              // Error
              <Alert variant="destructive" className="col-span-1 lg:col-span-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : jobs.length === 0 ? (
              // No Jobs
              <div className="col-span-1 flex min-h-[200px] items-center justify-center rounded-lg border-2 border-dashed bg-background p-8 text-center lg:col-span-2">
                <p className="text-lg font-medium text-muted-foreground">
                  No featured jobs are available at this moment. Please check back soon.
                </p>
              </div>
            ) : (
              // Render Job Cards
              jobs.map((job) => <JobCard key={job.id} job={job} />)
            )}
          </div>

          {/* View All Jobs Button */}
          <div className="mt-16 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/jobs">View All Jobs</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-8">
        <AboutPage />
      </section>
    </div>
  )
}
