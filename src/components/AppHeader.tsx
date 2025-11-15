'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'
import { Logo } from './Logo'
import Link from 'next/link'

export const AppHeader = () => (
  <header className="flex items-center justify-between whitespace-nowrap border-b px-4 sm:px-10 py-3 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
    <Logo />
    <nav className="hidden md:flex flex-1 justify-center gap-8">
      <div className="flex items-center gap-9">
        <Link className="text-sm font-medium text-muted-foreground hover:text-primary" href="/">
          Home
        </Link>
        <Link className="text-sm font-medium text-muted-foreground hover:text-primary" href="/jobs">
          Jobs
        </Link>
        <Link
          className="text-sm font-medium text-muted-foreground hover:text-primary"
          href="/about"
        >
          About Us
        </Link>
        <Link className="text-sm font-medium text-primary" href="/contact">
          Contact Us
        </Link>
      </div>
    </nav>
    <div className="hidden md:flex items-center gap-2">
      <Button variant="secondary">Post a Job</Button>
      <Button variant="outline">Log In</Button>
    </div>
    <Button variant="outline" size="icon" className="md:hidden">
      <Menu className="h-5 w-5" />
    </Button>
  </header>
)
