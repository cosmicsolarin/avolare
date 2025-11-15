'use client'

import React, { useState, useEffect, FormEvent, ChangeEvent } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  CheckCircle,
  Loader2,
  ChevronRight,
  Icon as LucideIcon,
} from 'lucide-react'

// --- IMPORT REAL SHADCN/UI COMPONENTS ---
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'

// --- CONFIGURATION ---
const PAYLOAD_API_URL = 'http://localhost:3000'

// --- TYPESCRIPT TYPES ---
interface SocialLink {
  id: string
  platform: 'facebook' | 'twitter' | 'linkedin' | 'instagram' | string
  url: string
}

interface SiteSettings {
  companyAddress?: string
  companyPhone?: string
  companyEmail?: string
  socialLinks?: SocialLink[]
}

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

// --- SVG Icons for Social Media (using Lucide) ---
const socialIcons: { [key: string]: React.ReactNode } = {
  facebook: <Facebook className="h-6 w-6 text-muted-foreground" />,
  twitter: <Twitter className="h-6 w-6 text-muted-foreground" />,
  linkedin: <Linkedin className="h-6 w-6 text-muted-foreground" />,
  instagram: <Instagram className="h-6 w-6 text-muted-foreground" />,
}

// --- The main Contact Page component ---
// NOTE: AppHeader and AppFooter have been removed.
// They are now in layout.tsx and will wrap this page automatically.
export default function ContactPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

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
        setError('Could not load contact information.')
      }
    }
    fetchSettings()
  }, [])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setIsSuccess(false)
    try {
      const response = await fetch(`${PAYLOAD_API_URL}/api/contact-submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      if (!response.ok) {
        const errorData = await response.json()
        const message = errorData.errors?.[0]?.message || 'An unknown error occurred.'
        throw new Error(message)
      }
      setIsSuccess(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const renderContactSkeletons = () => (
    <>
      {[...Array(3)].map((_, i) => (
        <li key={i} className="flex items-start gap-4">
          <Skeleton className="flex-shrink-0 size-10 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-1/4" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </li>
      ))}
    </>
  )

  const renderSocialSkeletons = () => (
    <>
      {[...Array(3)].map((_, i) => (
        <Skeleton key={i} className="size-12 rounded-full" />
      ))}
    </>
  )

  return (
    // This div is the main page content, wrapped by the layout
    <div className="px-4 sm:px-8 md:px-16 lg:px-24 py-10 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tighter">
            Contact Our Team
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to help. Fill out the form below or contact us directly to get in touch with
            our team.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-[22px]">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-primary/50 rounded-lg">
                  <CheckCircle className="h-16 w-16 text-primary mb-4" />
                  <h3 className="text-xl font-bold">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thank you for getting in touch. We'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="grid w-full items-center gap-1.5">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="grid w-full items-center gap-1.5">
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
                  </div>
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="e.g., Question about a job posting"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Please write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="h-36"
                    />
                  </div>
                  <div className="flex flex-col">
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full sm:w-auto sm:self-start min-w-[140px]"
                    >
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isLoading ? 'Sending...' : 'Send Message'}
                    </Button>
                    {error && <p className="text-sm text-destructive mt-2">{error}</p>}
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-[22px]">Direct Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-5">
                  {!settings ? (
                    renderContactSkeletons()
                  ) : (
                    <>
                      {settings.companyAddress && (
                        <li className="flex items-start gap-4">
                          <div className="flex-shrink-0 size-10 rounded-lg bg-accent flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Address</h3>
                            <p className="text-muted-foreground whitespace-pre-line">
                              {settings.companyAddress}
                            </p>
                          </div>
                        </li>
                      )}
                      {settings.companyPhone && (
                        <li className="flex items-start gap-4">
                          <div className="flex-shrink-0 size-10 rounded-lg bg-accent flex items-center justify-center">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Phone</h3>
                            <a
                              className="text-muted-foreground hover:text-primary"
                              href={`tel:${settings.companyPhone}`}
                            >
                              {settings.companyPhone}
                            </a>
                          </div>
                        </li>
                      )}
                      {settings.companyEmail && (
                        <li className="flex items-start gap-4">
                          <div className="flex-shrink-0 size-10 rounded-lg bg-accent flex items-center justify-center">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Email</h3>
                            <a
                              className="text-muted-foreground hover:text-primary"
                              href={`mailto:${settings.companyEmail}`}
                            >
                              {settings.companyEmail}
                            </a>
                          </div>
                        </li>
                      )}
                    </>
                  )}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-[22px]">Follow Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  {!settings
                    ? renderSocialSkeletons()
                    : settings.socialLinks?.map((link) => (
                        <Button
                          key={link.id}
                          variant="outline"
                          size="icon"
                          asChild
                          className="size-12 rounded-full"
                        >
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.platform}
                          >
                            {socialIcons[link.platform] || (
                              <ChevronRight className="h-6 w-6 text-muted-foreground" />
                            )}
                          </a>
                        </Button>
                      ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
