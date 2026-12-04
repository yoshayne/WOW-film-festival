import type { CollectionConfig } from 'payload'
import { isLoggedIn } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
    description: 'Upload, replace and delete images here. Pick them from any page or section.',
  },
  access: {
    read: () => true, // images are public on the website
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 400, position: 'centre' },
      { name: 'card', width: 800, height: 1000, position: 'centre' },
      { name: 'wide', width: 1920, withoutEnlargement: true },
      { name: 'logo', width: 600, withoutEnlargement: true },
    ],
    adminThumbnail: 'thumbnail',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: { description: 'Optional. A short description of the image (for accessibility and search). If left empty, the file name is used.' },
      hooks: {
        beforeValidate: [
          ({ value, data, req }) => {
            if (value) return value
            const name = String(data?.filename ?? (req as any)?.file?.name ?? 'Image')
            return name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() || 'Image'
          },
        ],
      },
    },
  ],
}
