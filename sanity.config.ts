import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {deskStructure} from './schemaTypes/deskStructure'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: '0xkenn-sanity-studio',

  projectId: '81cxb75t',
  dataset: 'production',

  plugins: [structureTool({structure: deskStructure}), visionTool()],

  schema: {
    types: schemaTypes,
    templates: (prev) => prev.filter((template) => !['siteSettings', 'homePage', 'aboutPage', 'projectsPage', 'contactPage'].includes(template.schemaType)),
  },
})
