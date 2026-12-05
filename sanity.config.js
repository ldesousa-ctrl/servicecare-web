'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { esESLocale } from '@sanity/locale-es-es'
import { projectId, dataset } from './cms/env'
import { schemaTypes, plantillas } from './cms/schemas'
import { estructura } from './cms/structure'

export default defineConfig({
  name: 'servicecare',
  title: 'Service Care · Panel',
  basePath: '/studio',
  projectId: projectId || 'sin-configurar',
  dataset,
  plugins: [structureTool({ structure: estructura }), esESLocale()],
  schema: {
    types: schemaTypes,
    templates: plantillas,
  },
  document: {
    // Solo se crean documentos desde las secciones (así siempre llevan su sección marcada)
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global' ? prev.filter((t) => t.templateId.includes('-')) : prev,
  },
})
