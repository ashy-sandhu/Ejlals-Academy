import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BookOpen } from 'lucide-react'

export default async function CoursesPage() {
    let courses: any[] = []
    let errorOccurred = false
    try {
        const payload = await getPayload({ config: configPromise })
        const result = await payload.find({
            collection: 'courses',
            depth: 1,
        })
        courses = result.docs
    } catch (error) {
        console.error('Failed to fetch courses:', error)
        errorOccurred = true
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-8">
                <header className="mb-20 text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Academic Programs</h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Authentic Islamic education designed for the modern world. Explore our curriculum across Quranic sciences, Arabic language, and traditional disciplines.
                    </p>
                </header>

                {errorOccurred ? (
                    <div className="bg-amber-50 border border-amber-200 p-8 rounded-[32px] text-center max-w-2xl mx-auto">
                        <h3 className="text-xl font-bold text-amber-900 mb-2">Our technical system is currently resting</h3>
                        <p className="text-amber-700">Database is temporarily offline. Please check back in a few minutes to explore our programs.</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="text-center py-20 text-slate-500">
                        No programs found yet.
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {courses.map((course: any) => (
                            <div key={course.id} className="group bg-white rounded-[32px] overflow-hidden border border-slate-200 hover:border-primary/30 hover:shadow-2xl transition-all duration-500">
                                <div className="aspect-video relative overflow-hidden bg-slate-100">
                                    {course.thumbnail ? (
                                        <Image
                                            src={typeof course.thumbnail === 'object' ? course.thumbnail.url : ''}
                                            alt={course.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                                            <BookOpen className="w-16 h-16 opacity-20" />
                                        </div>
                                    )}
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                                            {course.duration || 'Flexible'}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                                        {course.title}
                                    </h3>
                                    <p className="text-slate-600 mb-8 line-clamp-3 leading-relaxed">
                                        {course.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <span className="text-2xl font-bold text-slate-900">${course.price || '0'}</span>
                                            <span className="text-xs text-slate-400 font-medium">/ month</span>
                                        </div>
                                        <Link
                                            href={`/courses/${course.slug}`}
                                            className="flex items-center gap-2 bg-secondary text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-secondary/20 hover:scale-105 active:scale-95 transition-all"
                                        >
                                            Enroll Now
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
