import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST } from '@payloadcms/next/routes'
import configPromise from '@payload-config'
import { NextRequest } from 'next/server'

// Wrapper to map 'payload' param to 'slug' param expected by REST handlers
const createHandler = (handler: any) => {
    return async (req: NextRequest, context: { params: Promise<{ payload: string[] }> }) => {
        const params = await context.params
        // Map 'payload' to 'slug' as expected by the REST handlers
        const mappedContext = {
            params: Promise.resolve({ slug: params.payload })
        }
        return handler(req, mappedContext)
    }
}

export const GET = createHandler(REST_GET(configPromise))
export const POST = createHandler(REST_POST(configPromise))
export const DELETE = createHandler(REST_DELETE(configPromise))
export const PATCH = createHandler(REST_PATCH(configPromise))
export const OPTIONS = createHandler(REST_OPTIONS(configPromise))
