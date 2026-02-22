import {defineArrayMember, defineField, defineType} from 'sanity'

const singletonDocs = [
  'siteSettings',
  'homePage',
  'aboutPage',
  'projectsPage',
  'contactPage',
] as const

const socialLink = defineType({
  name: 'socialLink',
  title: 'Social Link',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      validation: (Rule) => Rule.required(),
      options: {
        list: [
          {title: 'GitHub', value: 'github'},
          {title: 'LinkedIn', value: 'linkedin'},
          {title: 'Instagram', value: 'instagram'},
          {title: 'Spotify', value: 'spotify'},
          {title: 'Other', value: 'other'},
        ],
        layout: 'dropdown',
      },
    }),
    defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'url', title: 'URL', type: 'url', validation: (Rule) => Rule.required().uri({allowRelative: false})}),
  ],
  preview: {
    select: {title: 'label', subtitle: 'platform'},
  },
})

const navItem = defineType({
  name: 'navItem',
  title: 'Navigation Item',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'path',
      title: 'Path / URL',
      type: 'string',
      description: 'Use /about for internal routes or a full URL for external links.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'external', title: 'External Link', type: 'boolean', initialValue: false}),
  ],
  preview: {
    select: {title: 'label', subtitle: 'path'},
  },
})

const techItem = defineType({
  name: 'techItem',
  title: 'Tech Item',
  type: 'object',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'iconKey', title: 'Icon Key', type: 'string'}),
    defineField({name: 'borderClass', title: 'Border Class', type: 'string'}),
    defineField({name: 'textClass', title: 'Text Class', type: 'string'}),
    defineField({name: 'iconClass', title: 'Icon Class', type: 'string'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'iconKey'},
  },
})

const techStackRow = defineType({
  name: 'techStackRow',
  title: 'Tech Stack Row',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'reverse', title: 'Reverse Marquee Direction', type: 'boolean', initialValue: false}),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [defineArrayMember({type: 'techItem'})],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'label', reverse: 'reverse', items: 'items'},
    prepare(selection) {
      const count = Array.isArray(selection.items) ? selection.items.length : 0
      return {
        title: selection.title || `Tech Row (${count} items)`,
        subtitle: selection.reverse ? 'Reverse' : 'Normal',
      }
    },
  },
})

const spotifyFeaturedPlaylist = defineType({
  name: 'spotifyFeaturedPlaylist',
  title: 'Spotify Featured Playlist',
  type: 'object',
  fields: [
    defineField({
      name: 'spotifyPlaylistId',
      title: 'Spotify Playlist ID',
      type: 'string',
      description: 'The playlist ID from the Spotify URL.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'customLabel', title: 'Custom Label', type: 'string'}),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
  preview: {
    select: {title: 'customLabel', subtitle: 'spotifyPlaylistId'},
    prepare({title, subtitle}) {
      return {
        title: title || 'Spotify Playlist',
        subtitle,
      }
    },
  },
})

const spotifySettings = defineType({
  name: 'spotifySettings',
  title: 'Spotify Settings',
  type: 'object',
  fields: [
    defineField({name: 'enabled', title: 'Enabled', type: 'boolean', initialValue: true}),
    defineField({
      name: 'topTracksLimit',
      title: 'Top Tracks Limit',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.required().min(1).max(5),
    }),
    defineField({
      name: 'topTracksRange',
      title: 'Top Tracks Range',
      type: 'string',
      initialValue: 'medium_term',
      options: {
        list: [
          {title: 'Short Term', value: 'short_term'},
          {title: 'Medium Term', value: 'medium_term'},
          {title: 'Long Term', value: 'long_term'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredPlaylists',
      title: 'Featured Playlists',
      type: 'array',
      of: [defineArrayMember({type: 'spotifyFeaturedPlaylist'})],
    }),
  ],
})

const githubSettings = defineType({
  name: 'githubSettings',
  title: 'GitHub Settings',
  type: 'object',
  fields: [
    defineField({name: 'enabled', title: 'Enabled', type: 'boolean', initialValue: true}),
    defineField({name: 'username', title: 'GitHub Username', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'pinnedReposLimit',
      title: 'Pinned Repositories Limit',
      type: 'number',
      initialValue: 6,
      validation: (Rule) => Rule.required().min(1).max(6),
    }),
  ],
})

const experienceObject = defineType({
  name: 'experienceObject',
  title: 'Experience Item (Inline)',
  type: 'object',
  fields: [
    defineField({name: 'company', title: 'Company', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'role', title: 'Role / Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'image', title: 'Company Logo / Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
    defineField({name: 'employmentType', title: 'Employment Type', type: 'string'}),
    defineField({name: 'location', title: 'Location', type: 'string'}),
    defineField({name: 'startDate', title: 'Start Date', type: 'date', validation: (Rule) => Rule.required()}),
    defineField({name: 'endDate', title: 'End Date', type: 'date'}),
    defineField({name: 'isCurrent', title: 'Current Role', type: 'boolean', initialValue: false}),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'techTags',
      title: 'Tech Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
  preview: {
    select: {title: 'role', subtitle: 'company'},
  },
})

const educationObject = defineType({
  name: 'educationObject',
  title: 'Education Item (Inline)',
  type: 'object',
  fields: [
    defineField({name: 'school', title: 'School', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'degree', title: 'Degree', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'image', title: 'School Logo / Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
    defineField({name: 'program', title: 'Program / Field of Study', type: 'string'}),
    defineField({name: 'startDate', title: 'Start Date', type: 'date'}),
    defineField({name: 'endDate', title: 'End Date', type: 'date'}),
    defineField({name: 'honors', title: 'Honors', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4}),
    defineField({
      name: 'tags',
      title: 'Tags / Coursework',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
  preview: {
    select: {title: 'school', subtitle: 'degree'},
  },
})

const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'brandName', title: 'Brand Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'resumeUrl', title: 'Resume URL', type: 'url'}),
    defineField({
      name: 'navItems',
      title: 'Navigation Items',
      type: 'array',
      of: [defineArrayMember({type: 'navItem'})],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'socials',
      title: 'Social Links',
      type: 'array',
      of: [defineArrayMember({type: 'socialLink'})],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})

const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({name: 'introTitle', title: 'Intro Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'introSubtitle', title: 'Intro Subtitle', type: 'text', rows: 3, validation: (Rule) => Rule.required()}),
    defineField({name: 'techSectionTitle', title: 'Tech Section Title', type: 'string', initialValue: 'Technology Used'}),
    defineField({
      name: 'techStackRows',
      title: 'Tech Stack Rows',
      type: 'array',
      of: [defineArrayMember({type: 'techStackRow'})],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({name: 'experienceSectionTitle', title: 'Experience Section Title', type: 'string', initialValue: 'Experience'}),
    defineField({
      name: 'experiences',
      title: 'Inline Experiences (Optional)',
      description: 'Optional. If left empty, the frontend can read separate experienceItem documents.',
      type: 'array',
      of: [defineArrayMember({type: 'experienceObject'})],
    }),
    defineField({name: 'educationSectionTitle', title: 'Education Section Title', type: 'string', initialValue: 'Education'}),
    defineField({
      name: 'educationItems',
      title: 'Inline Education Items (Optional)',
      description: 'Optional. If left empty, the frontend can read separate educationItem documents.',
      type: 'array',
      of: [defineArrayMember({type: 'educationObject'})],
    }),
    defineField({name: 'spotifySectionTitle', title: 'Spotify Section Title', type: 'string', initialValue: 'Listening on Spotify'}),
    defineField({name: 'spotify', title: 'Spotify', type: 'spotifySettings'}),
    defineField({name: 'githubSectionTitle', title: 'GitHub Section Title', type: 'string', initialValue: 'GitHub'}),
    defineField({name: 'github', title: 'GitHub', type: 'githubSettings'}),
  ],
  preview: {prepare: () => ({title: 'Home Page'})},
})

const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Page Title', type: 'string'}),
    defineField({name: 'name', title: 'Display Name', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'profileImageUrl', title: 'Profile Image URL', type: 'url'}),
    defineField({name: 'bioTitle', title: 'Bio Title', type: 'string', initialValue: 'About Me'}),
    defineField({
      name: 'bioParagraphs',
      title: 'Bio Paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text'})],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {prepare: () => ({title: 'About Page'})},
})


const projectItem = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
    }),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
    defineField({name: 'image', title: 'Project Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
    defineField({
      name: 'techTags',
      title: 'Tech Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'repoUrl', title: 'Repository URL', type: 'url'}),
    defineField({name: 'liveUrl', title: 'Live URL', type: 'url'}),
    defineField({name: 'demoUrl', title: 'Demo URL (YouTube or other)', type: 'url'}),
    defineField({name: 'demoLabel', title: 'Demo Button Label', type: 'string', initialValue: 'Demo'}),
    defineField({name: 'featured', title: 'Featured', type: 'boolean', initialValue: false}),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Completed', value: 'Completed'},
          {title: 'In Progress', value: 'In Progress'},
          {title: 'Archived', value: 'Archived'},
        ],
        layout: 'dropdown',
      },
    }),
    defineField({name: 'order', title: 'Order', type: 'number', validation: (Rule) => Rule.required()}),
  ],
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'title', subtitle: 'status', media: 'image'},
  },
})

const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects Page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
    defineField({name: 'ctaLabel', title: 'CTA Label', type: 'string'}),
    defineField({name: 'ctaUrl', title: 'CTA URL', type: 'url'}),
    defineField({
      name: 'projects',
      title: 'Inline Projects (Optional)',
      description: 'Optional. If empty, the frontend reads separate project documents.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'slug', title: 'Slug', type: 'string'}),
            defineField({name: 'summary', title: 'Summary', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
            defineField({name: 'image', title: 'Project Image', type: 'image', options: {hotspot: true}}),
            defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
            defineField({name: 'techTags', title: 'Tech Tags', type: 'array', of: [defineArrayMember({type: 'string'})], options: {layout: 'tags'}}),
            defineField({name: 'repoUrl', title: 'Repository URL', type: 'url'}),
            defineField({name: 'liveUrl', title: 'Live URL', type: 'url'}),
            defineField({name: 'demoUrl', title: 'Demo URL (YouTube or other)', type: 'url'}),
            defineField({name: 'demoLabel', title: 'Demo Button Label', type: 'string', initialValue: 'Demo'}),
            defineField({name: 'featured', title: 'Featured', type: 'boolean', initialValue: false}),
            defineField({name: 'status', title: 'Status', type: 'string'}),
            defineField({name: 'order', title: 'Order', type: 'number'}),
          ],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Projects Page'})},
})

const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'ctaLabel', title: 'CTA Label', type: 'string'}),
    defineField({name: 'ctaUrl', title: 'CTA URL', type: 'url'}),
    defineField({
      name: 'projects',
      title: 'Inline Projects (Optional)',
      description: 'Optional. If empty, the frontend reads separate project documents.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({name: 'slug', title: 'Slug', type: 'string'}),
            defineField({name: 'summary', title: 'Summary', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
            defineField({name: 'image', title: 'Project Image', type: 'image', options: {hotspot: true}}),
            defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
            defineField({name: 'techTags', title: 'Tech Tags', type: 'array', of: [defineArrayMember({type: 'string'})], options: {layout: 'tags'}}),
            defineField({name: 'repoUrl', title: 'Repository URL', type: 'url'}),
            defineField({name: 'liveUrl', title: 'Live URL', type: 'url'}),
            defineField({name: 'demoUrl', title: 'Demo URL (YouTube or other)', type: 'url'}),
            defineField({name: 'demoLabel', title: 'Demo Button Label', type: 'string', initialValue: 'Demo'}),
            defineField({name: 'featured', title: 'Featured', type: 'boolean', initialValue: false}),
            defineField({name: 'status', title: 'Status', type: 'string'}),
            defineField({name: 'order', title: 'Order', type: 'number'}),
          ],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Contact Page'})},
})

const experienceItem = defineType({
  name: 'experienceItem',
  title: 'Experience Item',
  type: 'document',
  fields: [
    defineField({name: 'company', title: 'Company', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'role', title: 'Role / Title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'image', title: 'Company Logo / Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
    defineField({name: 'employmentType', title: 'Employment Type', type: 'string'}),
    defineField({name: 'location', title: 'Location', type: 'string'}),
    defineField({name: 'startDate', title: 'Start Date', type: 'date', validation: (Rule) => Rule.required()}),
    defineField({name: 'endDate', title: 'End Date', type: 'date'}),
    defineField({name: 'isCurrent', title: 'Current Role', type: 'boolean', initialValue: false}),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 4, validation: (Rule) => Rule.required()}),
    defineField({name: 'highlights', title: 'Highlights', type: 'array', of: [defineArrayMember({type: 'string'})]}),
    defineField({
      name: 'techTags',
      title: 'Tech Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'order', title: 'Order', type: 'number', validation: (Rule) => Rule.required()}),
  ],
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'role', subtitle: 'company'},
    prepare({title, subtitle}) {
      return {title, subtitle}
    },
  },
})

const educationItem = defineType({
  name: 'educationItem',
  title: 'Education Item',
  type: 'document',
  fields: [
    defineField({name: 'school', title: 'School', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'degree', title: 'Degree', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'image', title: 'School Logo / Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'imageAlt', title: 'Image Alt Text', type: 'string'}),
    defineField({name: 'program', title: 'Program / Field of Study', type: 'string'}),
    defineField({name: 'startDate', title: 'Start Date', type: 'date'}),
    defineField({name: 'endDate', title: 'End Date', type: 'date'}),
    defineField({name: 'honors', title: 'Honors', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 4}),
    defineField({
      name: 'tags',
      title: 'Tags / Coursework',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({name: 'order', title: 'Order', type: 'number', validation: (Rule) => Rule.required()}),
  ],
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'school', subtitle: 'degree'},
  },
})

export const portfolioSchemaTypes = [
  socialLink,
  navItem,
  techItem,
  techStackRow,
  spotifyFeaturedPlaylist,
  spotifySettings,
  githubSettings,
  experienceObject,
  educationObject,
  siteSettings,
  homePage,
  aboutPage,
  projectsPage,
  contactPage,
  projectItem,
  experienceItem,
  educationItem,
]

export const portfolioSingletonTypes = [...singletonDocs]
