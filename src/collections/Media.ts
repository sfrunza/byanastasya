import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import {
  revalidateHomeAfterChange,
  revalidateHomeAfterDelete,
} from '@/hooks/revalidateHome'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateHomeAfterChange],
    afterDelete: [revalidateHomeAfterDelete],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
  upload: {
    crop: false,
    focalPoint: false,
    // With R2 client uploads, mimeTypes alone forces the Worker to re-download the whole file on save.
    allowRestrictedFileTypes: true,
    mimeTypes: ['image/*', 'video/mp4', 'video/webm', 'video/quicktime'],
  },
}