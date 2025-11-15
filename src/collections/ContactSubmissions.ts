// src/payload/collections/ContactSubmissions/index.ts
import type { Access, CollectionConfig } from 'payload'

const authenticated: Access = ({ req: { user } }) => {
  // If there is a user, they are authenticated
  if (user) {
    return true
  }

  // Reject the request
  return false
}

// Or use this if you don't have the 'authenticated' access file:
// const adminsOnly: Access = ({ req: { user } }) => {
//   return user && user.roles?.includes('admin')
// }

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['name', 'email', 'subject', 'createdAt'],
  },
  access: {
    create: () => true, // Public can create
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
    },
    {
      name: 'subject',
      label: 'Subject',
      type: 'text',
      required: true,
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea',
      required: true,
    },
  ],
}
