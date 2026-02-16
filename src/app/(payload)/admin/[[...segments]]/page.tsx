import { RootPage } from '@payloadcms/next/views'
/* @ts-expect-error */
import configPromise from '@payload-config'
import { generatePageMetadata } from '@payloadcms/next/views'

type Args = {
    params: Promise<{
        segments: string[]
    }>
    searchParams: Promise<{
        [key: string]: string | string[]
    }>
}

export const generateMetadata = ({ params, searchParams }: Args) =>
    generatePageMetadata({ config: configPromise, params, searchParams })

const Page = ({ params, searchParams }: Args) => {
    return RootPage({ config: configPromise, params, searchParams })
}

export default Page
