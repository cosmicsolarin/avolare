'use client'

import React from 'react'
import { Search, MapPin, Briefcase } from 'lucide-react'

// --- IMPORT SHADCN/UI COMPONENTS ---
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// --- TYPESCRIPT TYPE ---
// This should match the type definition in your main jobs page
export interface Filters {
  title: string
  country: string
  designation: string
  processingTime: 'all' | 'under-1-week' | '1-2-weeks' | '2-plus-weeks'
}

interface JobFiltersProps {
  filters: Filters
  onFilterChange: (newFilters: Filters) => void
  // --- ADDED PROPS TO RECEIVE DYNAMIC DATA ---
  uniqueCountries: string[]
  uniqueDesignations: string[]
  uniqueProcessingTimes: string[]
  className?: string
}

// --- JOB FILTERS COMPONENT ---
export const JobFilters: React.FC<JobFiltersProps> = ({
  filters,
  onFilterChange,
  uniqueCountries,
  uniqueDesignations,
  uniqueProcessingTimes,
  className,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    onFilterChange({ ...filters, [name]: value })
  }

  const handleSelectChange = (name: string, value: string) => {
    onFilterChange({ ...filters, [name]: value })
  }

  const handleRadioChange = (value: string) => {
    onFilterChange({
      ...filters,
      processingTime: value as Filters['processingTime'],
    })
  }

  const clearFilters = () => {
    onFilterChange({
      title: '',
      // --- UPDATED to 'all' ---
      country: 'all',
      designation: 'all',
      // --- END UPDATE ---
      processingTime: 'all',
    })
  }

  return (
    <Card className={`w-full ${className}`}>
      <CardHeader>
        <CardTitle>Filter Jobs</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Job Title Filter */}
        <div className="space-y-2">
          {/* UPDATED LABEL */}
          <Label htmlFor="title">Job Title or Company</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="title"
              name="title"
              placeholder="Job title, company"
              className="pl-9"
              value={filters.title}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Country Filter - CHANGED TO SELECT */}
        <div className="space-y-2">
          <Label htmlFor="country">Country or Location</Label>
          <Select
            value={filters.country}
            onValueChange={(value) => handleSelectChange('country', value)}
          >
            <SelectTrigger id="country">
              <SelectValue placeholder="Select a country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {uniqueCountries.map((country) => (
                <SelectItem key={country} value={country.toLowerCase()}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Designation Filter - CHANGED TO SELECT */}
        <div className="space-y-2">
          <Label htmlFor="designation">Designation</Label>
          <Select
            value={filters.designation}
            onValueChange={(value) => handleSelectChange('designation', value)}
          >
            <SelectTrigger id="designation">
              <SelectValue placeholder="Select a designation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Designations</SelectItem>
              {uniqueDesignations.map((designation) => (
                <SelectItem key={designation} value={designation.toLowerCase()}>
                  {designation}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Processing Time Filter */}
        <div className="space-y-3">
          <Label>Processing Time</Label>
          <RadioGroup value={filters.processingTime} onValueChange={handleRadioChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="r-all" />
              <Label htmlFor="r-all" className="font-normal">
                All
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="under-1-week" id="r-1" />
              <Label htmlFor="r-1" className="font-normal">
                Under 1 week
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="1-2-weeks" id="r-2" />
              <Label htmlFor="r-2" className="font-normal">
                1-2 weeks
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="2-plus-weeks" id="r-3" />
              <Label htmlFor="r-3" className="font-normal">
                2+ weeks
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Action Buttons */}
        <div className="border-t pt-6">
          <Button onClick={clearFilters} variant="ghost" className="w-full">
            Clear Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
