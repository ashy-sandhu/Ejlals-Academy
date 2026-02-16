import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
    admin: {
        user: 'users',
        importMap: {
            baseDir: path.resolve(dirname),
        },
    },
    collections: [
        {
            slug: 'users',
            auth: true,
            fields: [],
        },
        {
            slug: 'courses',
            admin: {
                useAsTitle: 'title',
            },
            fields: [
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'slug',
                    type: 'text',
                    required: true,
                    admin: {
                        position: 'sidebar',
                    },
                },
                {
                    name: 'description',
                    type: 'textarea',
                },
                {
                    name: 'duration',
                    type: 'text',
                },
                {
                    name: 'price',
                    type: 'number',
                },
                {
                    name: 'showOnHome',
                    type: 'checkbox',
                    defaultValue: false,
                    label: 'Show on Home Screen',
                },
                {
                    name: 'thumbnail',
                    type: 'upload',
                    relationTo: 'media',
                },
            ],
        },
        {
            slug: 'books',
            admin: {
                useAsTitle: 'title',
            },
            fields: [
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'slug',
                    type: 'text',
                    required: true,
                    admin: {
                        position: 'sidebar',
                    },
                },
                {
                    name: 'author',
                    type: 'text',
                },
                {
                    name: 'description',
                    type: 'textarea',
                },
                {
                    name: 'showOnHome',
                    type: 'checkbox',
                    defaultValue: false,
                    label: 'Show on Home Screen',
                },
                {
                    name: 'coverImage',
                    type: 'upload',
                    relationTo: 'media',
                },
                {
                    name: 'file',
                    type: 'upload',
                    relationTo: 'media',
                },
            ],
        },
        {
            slug: 'posts',
            admin: {
                useAsTitle: 'title',
            },
            fields: [
                {
                    name: 'title',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'slug',
                    type: 'text',
                    required: true,
                    admin: {
                        position: 'sidebar',
                    },
                },
                {
                    name: 'content',
                    type: 'richText',
                    required: true,
                },
                {
                    name: 'showOnHome',
                    type: 'checkbox',
                    defaultValue: false,
                    label: 'Show on Home Screen',
                },
                {
                    name: 'thumbnail',
                    type: 'upload',
                    relationTo: 'media',
                },
            ],
        },
        {
            slug: 'inquiries',
            admin: {
                useAsTitle: 'name',
            },
            fields: [
                {
                    name: 'name',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'email',
                    type: 'email',
                    required: true,
                },
                {
                    name: 'pathMapping',
                    type: 'select',
                    options: [
                        { label: 'Quran Mastery', value: 'quran' },
                        { label: 'Sacred Sciences', value: 'sacred' },
                        { label: 'Language Hub', value: 'language' },
                        { label: 'Youth Academy', value: 'youth' },
                    ],
                },
                {
                    name: 'courseName',
                    type: 'text',
                },
                {
                    name: 'timings',
                    type: 'text',
                },
                {
                    name: 'message',
                    type: 'textarea',
                },
            ],
        },
        {
            slug: 'media',
            upload: true,
            fields: [
                {
                    name: 'alt',
                    type: 'text',
                    required: true,
                },
            ],
        },
    ],
    editor: lexicalEditor({}),
    secret: process.env.PAYLOAD_SECRET || 'REPLACE_WITH_A_REAL_SECRET',
    typescript: {
        outputFile: path.resolve(dirname, 'payload-types.ts'),
    },
    db: postgresAdapter({
        pool: {
            connectionString: process.env.DATABASE_URI || '',
        },
    }),
})
