import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import HomeClient from './HomeClient'

export default async function HomePage() {
    let courses: any[] = []
    let books: any[] = []
    let posts: any[] = []

    try {
        const payload = await getPayload({ config: configPromise })

        // Fetch featured items
        const coursesResult = await payload.find({
            collection: 'courses',
            where: {
                showOnHome: { equals: true }
            },
            limit: 6,
        })
        courses = coursesResult.docs
        console.log('Courses fetched:', courses.length)

        const booksResult = await payload.find({
            collection: 'books',
            where: {
                showOnHome: { equals: true }
            },
            limit: 3,
        })
        books = booksResult.docs
        console.log('Books fetched:', books.length)

        const postsResult = await payload.find({
            collection: 'posts',
            where: {
                showOnHome: { equals: true }
            },
            limit: 4,
        })
        posts = postsResult.docs
        console.log('Posts fetched:', posts.length)
    } catch (error) {
        console.warn('Database connection failed. Running in offline mode.')
    }

    return (
        <HomeClient
            initialCourses={JSON.parse(JSON.stringify(courses))}
            initialBooks={JSON.parse(JSON.stringify(books))}
            initialPosts={JSON.parse(JSON.stringify(posts))}
        />
    )
}
