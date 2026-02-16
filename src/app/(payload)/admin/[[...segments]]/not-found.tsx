import { NotFoundPage } from '@payloadcms/next/views'
/* @ts-expect-error */
import configPromise from '@payload-config'

type Args = {
    params: Promise<{
        segments: string[]
    }>
    searchParams: Promise<{
        [key: string]: string | string[]
    }>
}

export const generateMetadata = ({ params, searchParams }: Args) =>
    NotFoundPage({ config: configPromise, params, searchParams })

const Page = ({ params, searchParams }: Args) => {
    return NotFoundPage({ config: configPromise, params, searchParams })
}

export default Page
