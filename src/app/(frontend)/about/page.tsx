'use client'

import React, { useState, useEffect } from 'react'
import {
  Rocket,
  Users,
  Eye,
  ShieldCheck,
  Lightbulb,
  Handshake,
  UsersRound,
  Briefcase,
  Building,
} from 'lucide-react'

// --- IMPORT SHADCN/UI COMPONENTS ---
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

// --- CONFIGURATION ---
const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'

// --- TYPESCRIPT TYPES ---
interface SiteSettings {
  aboutUs?: string
}

// --- TEAM MEMBERS (Static Data) ---
// In the future, this could come from a new 'team' collection in Payload
const teamMembers = [
  {
    name: 'Alex Chen',
    role: 'Founder & CEO',
    linkedIn: '#',
    imageUrl: 'https://placehold.co/180x180/e7b60a/0f2a59?text=AC',
  },
  {
    name: 'Brenda Smith',
    role: 'Head of Product',
    linkedIn: '#',
    imageUrl: 'https://placehold.co/180x180/e7b60a/0f2a59?text=BS',
  },
  {
    name: 'Carlos Gomez',
    role: 'Lead Engineer',
    linkedIn: '#',
    imageUrl: 'https://placehold.co/180x180/e7b60a/0f2a59?text=CG',
  },
  {
    name: 'Diana Prince',
    role: 'Marketing Director',
    linkedIn: '#',
    imageUrl: 'https://placehold.co/180x180/e7b60a/0f2a59?text=DP',
  },
]

// --- The main About Us Page component ---
export default function AboutPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${PAYLOAD_API_URL}/api/globals/site-settings`)
        if (!response.ok) {
          throw new Error('Failed to fetch site settings')
        }
        const data: SiteSettings = await response.json()
        setSettings(data)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchSettings()
  }, [])

  return (
    // This component is wrapped by layout.tsx, so no header/footer needed here
    <div className="flex flex-1 flex-col bg-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[480px] w-full items-center justify-center overflow-hidden px-12 text-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center "
          style={{
            backgroundImage: `url('/about.png')`,
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-background/20 to-background/0" />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 flex max-w-2xl flex-col items-center gap-8 p-6 text-white">
          <h1 className="text-4xl font-black tracking-tighter sm:text-5xl">
            Connecting Talent with Opportunity
          </h1>
          <p className="text-lg text-white/90">
            We're on a mission to bridge the gap between talented professionals and innovative
            companies, creating a future where everyone can find a fulfilling career.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Find Your Dream Job
            </Button>
            <Button size="lg" variant="secondary">
              Post a Job Opening
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-8 sm:py-16 md:py-24">
        <div className="flex flex-col gap-16 sm:gap-24">
          {/* Mission & Vision Section */}
          <section className="flex flex-col items-center gap-10 text-center">
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-black tracking-tighter sm:text-4xl">
                Our Mission and Vision
              </h2>
              {/* This text will be loaded from Payload CMS */}
              {isLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : (
                <p className="max-w-3xl text-lg text-muted-foreground">
                  {settings?.aboutUs ||
                    'We believe in a future where everyone has the opportunity to pursue a fulfilling career. Our platform is built on the foundation of transparency, efficiency, and connection.'}
                </p>
              )}
            </div>
            <div className="grid w-full grid-cols-1 gap-20 md:grid-cols-3">
              <Card>
                <CardHeader className="flex-col items-center gap-4 text-center">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <CardTitle>Our Purpose</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">
                    To empower individuals by connecting them with meaningful work that matches
                    their skills and aspirations.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex-col items-center gap-4 text-center">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Users className="h-6 w-6" />
                  </div>
                  <CardTitle>Our Drive</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">
                    To simplify and humanize the recruitment process for companies of all sizes,
                    from startups to enterprises.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex-col items-center gap-4 text-center">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Eye className="h-6 w-6" />
                  </div>
                  <CardTitle>Our Vision</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">
                    To become the world's most trusted and effective job matching platform,
                    fostering a vibrant global community.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Core Values Section */}
          <section className="flex flex-col items-center gap-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight">Our Core Values</h2>
            <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
              <Card className="flex flex-col items-center gap-3 p-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <h4 className="font-semibold">Integrity</h4>
              </Card>
              <Card className="flex flex-col items-center gap-3 p-4">
                <Lightbulb className="h-8 w-8 text-primary" />
                <h4 className="font-semibold">Innovation</h4>
              </Card>
              <Card className="flex flex-col items-center gap-3 p-4">
                <UsersRound className="h-8 w-8 text-primary" />
                <h4 className="font-semibold">Inclusivity</h4>
              </Card>
              <Card className="flex flex-col items-center gap-3 p-4">
                <Handshake className="h-8 w-8 text-primary" />
                <h4 className="font-semibold">Connection</h4>
              </Card>
            </div>
          </section>

          {/* Team Section */}
          <section className="flex flex-col items-center gap-8">
            <h2 className="text-2xl font-bold tracking-tight">The Team Behind The Mission</h2>
            <div className="grid grid-cols-1 gap-20 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div key={member.name} className="flex flex-col items-center gap-3 text-center">
                  <Avatar className="h-36 w-36">
                    <AvatarImage src={member.imageUrl} alt={`Headshot of ${member.name}`} />
                    <AvatarFallback>
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                    <a
                      className="text-sm font-medium text-primary hover:underline"
                      href={member.linkedIn}
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="flex flex-col items-center gap-4 bg-primary/10 p-8 text-center">
              <Briefcase className="h-10 w-10 text-primary" />
              <h3 className="text-xl font-bold">Ready to find your next role?</h3>
              <p className="text-sm text-muted-foreground">
                Browse thousands of job openings from top companies and apply today.
              </p>
              <Button className="mt-2">Search Jobs</Button>
            </Card>
            <Card className="flex flex-col items-center gap-4 p-8 text-center">
              <Building className="h-10 w-10 text-primary" />
              <h3 className="text-xl font-bold">Are you hiring?</h3>
              <p className="text-sm text-muted-foreground">
                Reach millions of qualified candidates by posting your job vacancies on our
                platform.
              </p>
              <Button className="mt-2" variant="secondary">
                Post a Job
              </Button>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}
