'use client'
import React from 'react'
import { Logo } from './Logo'

export const AppFooter = () => (
  <footer className="bg-card border-t text-muted-foreground">
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Logo />
          <p className="text-sm mt-4">From Dreams to Destination.</p>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4">Candidates</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-primary" href="#">
                Find a Job
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Upload CV
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Career Advice
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4">Employers</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-primary" href="#">
                Post a Job
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Search Candidates
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-primary" href="#">
                About Us
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Contact
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t text-center text-sm">
        <p>© 2024 Avolare. All rights reserved.</p>
      </div>
    </div>
  </footer>
)
