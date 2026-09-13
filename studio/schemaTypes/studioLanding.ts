import { defineType } from 'sanity'

export const studioLanding = defineType({
  name: 'studioLanding',
  title: 'Studio Hire Landing',
  type: 'document',
  groups: [
    {
      name: 'page',
      title: 'Page',
      default: true,
    },
    {
      name: 'terms',
      title: 'Terms',
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Main heading for the Studio Hire landing page',
      group: 'page',
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      description: 'Used to generate the page URL. Click "Generate" to create from the title.',
      group: 'page',
      options: {
        source: 'title',
      },
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'SEO meta description (recommended 150-160 characters)',
      validation: (Rule) => Rule.max(160),
      group: 'page',
    },
    {
      name: 'studios',
      title: 'Studios',
      type: 'array',
      description: 'Studios featured on the landing page. Drag to reorder.',
      of: [
        {
          type: 'reference',
          to: [{ type: 'studio' }],
        },
      ],
      group: 'page',
    },
    // Terms Tab
    {
      name: 'termsHeader',
      title: 'Header',
      type: 'string',
      description: 'Header text for the terms section',
      group: 'terms',
    },
    {
      name: 'termsTitle',
      title: 'Title',
      type: 'string',
      description: 'Title for the terms section',
      group: 'terms',
    },
    {
      name: 'termsIntro',
      title: 'Intro',
      type: 'portableText',
      description: 'Introduction text for the terms section',
      group: 'terms',
    },
    {
      name: 'termsAndConditions',
      title: 'Terms & Conditions',
      type: 'array',
      description: 'Terms and conditions sections. Shared across all studios.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'content',
              title: 'Content',
              type: 'portableText',
            },
          ],
          preview: {
            select: {
              title: 'title',
            },
          },
        },
      ],
      group: 'terms',
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
