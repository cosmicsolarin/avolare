'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Loader2, AlertCircle, ArrowLeft } from 'lucide-react'

// --- IMPORT SHADCN/UI COMPONENTS ---
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

// --- CONFIGURATION ---
const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'

// --- TYPESCRIPT TYPES ---
interface Job {
  id: string
  designation: string
  companyName: string
  location: string
}

interface ApplicationFormData {
  job: string // This will be the job ID
  firstName: string
  lastName: string
  email: string
  phone: string
  linkedinProfile: string
  resumeLink: string
  // coverLetter: string // Note: Your 'Applications' collection doesn't have a cover letter field.
}

// --- JOB APPLICATION PAGE COMPONENT ---
export default function JobApplicationPage() {
  const router = useRouter()
  const params = useParams()
  const jobId = params.jobId as string

  const [job, setJob] = useState<Job | null>(null)
  const [isLoadingJob, setIsLoadingJob] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const [formData, setFormData] = useState<ApplicationFormData>({
    job: jobId,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    linkedinProfile: '',
    resumeLink: '',
  })

  // 1. Fetch the Job Details
  useEffect(() => {
    if (!jobId) return

    const fetchJob = async () => {
      try {
        setIsLoadingJob(true)
        const response = await fetch(`${PAYLOAD_API_URL}/api/jobs/${jobId}`)
        if (!response.ok) {
          throw new Error('Job not found.')
        }
        const data = (await response.json()) as Job
        setJob(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load job details.')
      } finally {
        setIsLoadingJob(false)
      }
    }

    fetchJob()
  }, [jobId])

  // 2. Handle Form Input Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // 3. Handle Form Submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch(`${PAYLOAD_API_URL}/api/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        // Try to parse error from Payload
        const errorData = await response.json()
        const message = errorData.errors?.[0]?.message || 'An unknown error occurred.'
        throw new Error(message)
      }

      // Success!
      setIsSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit application.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // --- RENDER STATES ---

  // Show success message
  if (isSuccess) {
    return (
      <div className="mx-auto max-w-2xl py-20 text-center">
        <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
        <h1 className="text-3xl font-bold">Application Sent!</h1>
        <p className="mt-2 text-muted-foreground">
          Your application for {job?.designation} has been submitted. We'll be in touch.
        </p>
        <Button asChild className="mt-6">
          <Link href="/jobs">Back to Job Listings</Link>
        </Button>
      </div>
    )
  }

  // Show loading skeleton for the job title
  const renderHeader = () => {
    if (isLoadingJob) {
      return (
        <div className="space-y-3">
          <Skeleton className="h-10 w-3/4 rounded-lg" />
          <Skeleton className="h-6 w-1/2 rounded-lg" />
        </div>
      )
    }
    if (job) {
      return (
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">
            Apply for {job.designation} at {job.companyName}
          </h1>
          <p className="text-muted-foreground">{job.location}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:px-0">
      {/* Page Header */}
      {renderHeader()}

      {/* Progress Bar */}
      <div className="my-8 space-y-2">
        <Label>Application Progress</Label>
        <Progress value={25} className="h-2" />
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Information */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Personal Information</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Contact Information</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                placeholder="(123) 456-7890"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedinProfile">LinkedIn Profile (Optional)</Label>
            <Input
              id="linkedinProfile"
              name="linkedinProfile"
              placeholder="https://linkedin.com/in/yourprofile"
              value={formData.linkedinProfile}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Application Details */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Application Details</h2>
          <div className="space-y-2">
            <Label htmlFor="resumeLink">Link to Online Resume (Optional)</Label>
            <Input
              id="resumeLink"
              name="resumeLink"
              placeholder="e.g., Google Doc, Personal Website, Portfolio"
              value={formData.resumeLink}
              onChange={handleChange}
            />
            <p className="text-sm text-muted-foreground">
              Your Payload 'Applications' collection is set up for a link, not a file upload.
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
            <Textarea
              id="coverLetter"
              name="coverLetter"
              placeholder="Write a brief message..."
              rows={5}
              // Note: This field is not in your Payload collection,
              // so it won't be saved unless you add it.
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Submission Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Form Footer */}
        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t pt-6 sm:flex-row">
          <Button variant="link" asChild className="p-0">
            <Link href="/jobs">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go back to job listing
            </Link>
          </Button>
          <Button type="submit" disabled={isSubmitting || isLoadingJob}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Application'
            )}
          </Button>
        </div>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            By applying, you agree to our{' '}
            <Link href="/privacy" className="underline hover:text-primary">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/terms" className="underline hover:text-primary">
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  )
}
