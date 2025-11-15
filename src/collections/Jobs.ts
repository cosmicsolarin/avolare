// src/payload/collections/Jobs/index.ts
import type { Access, CollectionConfig } from 'payload'

const authenticated: Access = ({ req: { user } }) => {
  // If there is a user, they are authenticated
  if (user) {
    return true
  }

  // Reject the request
  return false
}

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  admin: {
    useAsTitle: 'designation',
    defaultColumns: ['designation', 'companyName', 'location', 'featured'],
  },
  access: {
    read: () => true, // Publicly readable
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'designation',
      label: 'Designation (Job Title)',
      type: 'text',
      required: true,
    },
    {
      name: 'companyName',
      label: 'Company Name',
      type: 'text',
      required: true,
    },
    {
      name: 'location',
      label: 'Location',
      type: 'text',
      admin: {
        placeholder: 'e.g., London, UK',
      },
      required: true,
    },
    {
      name: 'country',
      label: 'Country',
      type: 'text',
      admin: {
        description: 'Used for filtering. e.g., UK',
      },
      required: true,
    },
    {
      name: 'processingTime',
      label: 'Processing Time',
      type: 'text',
      admin: {
        placeholder: 'e.g., 1-2 weeks',
      },
    },
    {
      name: 'tags',
      label: 'Tags',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Full-time', value: 'full-time' },
        { label: 'Remote', value: 'remote' },
        { label: 'Contract', value: 'contract' },
        { label: 'Visa Sponsored', value: 'visa-sponsored' },
      ],
    },
    {
      name: 'description',
      label: 'Job Description',
      type: 'textarea',
    },
    {
      name: 'featured',
      label: 'Featured Job',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show this job on the homepage.',
      },
    },
  ],
}
