import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
    try {
        const payload = await getPayload({ config: configPromise })
        const data = await req.json()

        const inquiry = await payload.create({
            collection: 'inquiries',
            data: {
                name: data.name,
                email: data.email,
                pathMapping: data.pathMapping,
                courseName: data.courseName,
                timings: data.timings,
                message: data.message,
            },
        })

        return NextResponse.json({ success: true, id: inquiry.id })
    } catch (error: any) {
        console.error('Inquiry submission error:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
