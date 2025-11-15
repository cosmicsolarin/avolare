'use client'

import React from 'react'
import Link from 'next/link'
import { MapPin, Bookmark, Briefcase, Clock, CalendarDays } from 'lucide-react'

// --- IMPORT SHADCN/UI COMPONENTS ---
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// --- TYPESCRIPT TYPE ---
// This should match the type definition in your main jobs page
export interface Job {
  id: string
  designation: string
  companyName: string
  location: string
  tags?: ('full-time' | 'remote' | 'contract' | 'visa-sponsored')[]
  processingTime?: string
  createdAt: string // Assuming createdAt is a string date
}

interface JobCardProps {
  job: Job
}

// --- HELPER FUNCTION for date formatting ---
function timeAgo(dateString: string): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000)
  let interval = seconds / 31536000
  if (interval > 1) {
    return Math.floor(interval) + ' years ago'
  }
  interval = seconds / 2592000
  if (interval > 1) {
    return Math.floor(interval) + ' months ago'
  }
  interval = seconds / 86400
  if (interval > 1) {
    return Math.floor(interval) + ' days ago'
  }
  interval = seconds / 3600
  if (interval > 1) {
    return Math.floor(interval) + ' hours ago'
  }
  interval = seconds / 60
  if (interval > 1) {
    return Math.floor(interval) + ' minutes ago'
  }
  return Math.floor(seconds) + ' seconds ago'
}

// --- JOB CARD COMPONENT ---
export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const getTagVariant = (tag: string): 'default' | 'secondary' | 'outline' => {
    switch (tag) {
      case 'full-time':
        return 'default' // Uses primary color (gold)
      case 'remote':
        return 'secondary' // Uses secondary color (blue)
      case 'contract':
        return 'outline'
      case 'visa-sponsored':
        return 'default'
      default:
        return 'outline'
    }
  }

  const getTagLabel = (tag: string): string => {
    switch (tag) {
      case 'full-time':
        return 'Full-time'
      case 'remote':
        return 'Remote Friendly'
      case 'contract':
        return 'Contract'
      case 'visa-sponsored':
        return 'Visa Sponsored'
      default:
        return tag
    }
  }

  return (
    <Card className="flex w-full flex-col overflow-hidden transition-all hover:shadow-lg hover:ring-1 hover:ring-primary/50 sm:flex-row">
      {/* Company Logo */}
      <div className="flex items-center justify-center p-6 sm:w-28 sm:border-r">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-muted sm:h-12 sm:w-12">
          {/* Placeholder logo - replace with job.companyLogo */}
          <Briefcase className="h-8 w-8 text-muted-foreground sm:h-6 sm:w-6" />
        </div>
      </div>

      {/* Job Details */}
      <div className="flex-1 p-6 pt-0 sm:pt-6">
        <div className="flex flex-col justify-between sm:flex-row">
          <div>
            <h3 className="text-xl font-bold">{job.designation}</h3>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span>{job.companyName}</span>
              <span className="hidden text-xs sm:inline">•</span>
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </p>
          </div>
          <Button variant="ghost" size="icon" className="hidden text-muted-foreground sm:flex">
            <Bookmark className="h-5 w-5" />
          </Button>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {job.tags?.map((tag) => (
            <Badge key={tag} variant={getTagVariant(tag)}>
              {getTagLabel(tag)}
            </Badge>
          ))}
        </div>
      </div>

      {/* Apply Button & Date */}
      <div className="flex flex-col items-center justify-between gap-4 border-t p-6 sm:w-48 sm:border-l sm:border-t-0">
        <Button asChild className="w-full">
          {/* This is the new link */}
          <Link href={`/apply/${job.id}`}>Apply Now</Link>
        </Button>
        <div className="flex w-full items-center justify-center gap-2 text-xs text-muted-foreground">
          {job.processingTime && (
            <>
              <Clock className="h-3 w-3" />
              <span>{job.processingTime}</span>
              <span className="text-xs">•</span>
            </>
          )}
          <CalendarDays className="h-3 w-3" />
          <span>{timeAgo(job.createdAt)}</span>
        </div>
      </div>
    </Card>
  )
}
