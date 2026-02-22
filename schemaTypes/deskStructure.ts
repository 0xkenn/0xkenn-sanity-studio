import type {StructureResolver} from 'sanity/structure'

import {portfolioSingletonTypes} from './portfolio'

const singletonTitles: Record<string, string> = {
  siteSettings: 'Site Settings',
  homePage: 'Home Page',
  aboutPage: 'About Page',
  projectsPage: 'Projects Page',
  contactPage: 'Contact Page',
}

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio Content')
    .items([
      ...portfolioSingletonTypes.map((schemaType) =>
        S.listItem()
          .title(singletonTitles[schemaType] ?? schemaType)
          .id(schemaType)
          .child(S.document().schemaType(schemaType).documentId(schemaType)),
      ),
      S.divider(),
      S.listItem().title('Experience Items').schemaType('experienceItem').child(S.documentTypeList('experienceItem')),
      S.listItem().title('Education Items').schemaType('educationItem').child(S.documentTypeList('educationItem')),
      S.listItem().title('Projects').schemaType('project').child(S.documentTypeList('project')),
      S.divider(),
      ...S.documentTypeListItems().filter((listItem) => !portfolioSingletonTypes.includes(listItem.getId() as any)),
    ])
