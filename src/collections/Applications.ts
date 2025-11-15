// src/payload/collections/Applications/index.ts

import type { Access, CollectionConfig } from 'payload'

const authenticated: Access = ({ req: { user } }) => {
  // If there is a user, they are authenticated
  if (user) {
    return true
  }

  // Reject the request
  return false
}

export const Applications: CollectionConfig = {
  slug: 'applications',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['job', 'email', 'phone', 'createdAt'],
  },
  access: {
    create: () => true, // Public can create
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'job', // THIS IS THE CRITICAL CHANGE
      type: 'relationship',
      relationTo: 'jobs',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'firstName',
          type: 'text',
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'lastName',
          type: 'text',
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'email',
          type: 'email',
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'phone',
          type: 'text',
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'linkedinProfile',
      label: 'LinkedIn Profile (Optional)',
      type: 'text',
    },
    {
      name: 'resumeLink',
      label: 'Link to Online Resume (Optional)',
      type: 'text',
      admin: {
        placeholder: 'e.g., Google Doc, Personal Website, Portfolio',
      },
    },
  ],
}
