import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Download, Share2, BookOpen, Quote } from 'lucide-react'

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    let book = null

    try {
        const payload = await getPayload({ config: configPromise })
        const result = await payload.find({
            collection: 'books',
            where: {
                slug: { equals: slug }
            }
        })
        book = result.docs[0] || null
    } catch (error) {
        console.error('Failed to fetch book detail:', error)
    }

    if (!book) {
        return notFound()
    }

    return (
        <main className="min-h-screen bg-white">
            <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid lg:grid-cols-5 gap-20 items-center">
                        <div className="lg:col-span-2">
                            <div className="aspect-[3/4] rounded-[48px] overflow-hidden shadow-2xl relative bg-slate-200 border-8 border-white">
                                {book.coverImage ? (
                                    <Image src={typeof book.coverImage === 'object' ? book.coverImage.url : ''} alt={book.title} fill className="object-cover" />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <BookOpen className="w-32 h-32 text-slate-300 opacity-20" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-3">
                            <div className="flex items-center gap-3 text-primary font-bold text-xs uppercase tracking-widest mb-6">
                                <span className="w-8 h-px bg-primary"></span>
                                Scholarly Resource
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight">{book.title}</h1>
                            <p className="text-2xl text-slate-500 font-medium mb-10 flex items-center gap-3">
                                by <span className="text-slate-900">{book.author || 'Anonymous'}</span>
                            </p>

                            <div className="flex flex-wrap gap-4 mb-12">
                                {book.file && (
                                    <a
                                        href={typeof book.file === 'object' ? book.file.url : '#'}
                                        target="_blank"
                                        className="flex items-center gap-3 bg-secondary text-white px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-secondary/30 transition-all active:scale-95"
                                    >
                                        <Download className="w-6 h-6" />
                                        Download PDF
                                    </a>
                                )}
                                <button className="flex items-center gap-3 bg-white text-slate-900 border-2 border-slate-200 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all">
                                    <Share2 className="w-6 h-6" />
                                    Share Resource
                                </button>
                            </div>

                            <div className="p-8 rounded-[32px] bg-primary/5 border border-primary/10 relative overflow-hidden">
                                <Quote className="absolute -right-4 -bottom-4 w-32 h-32 text-primary/10" />
                                <p className="text-lg text-primary/80 italic font-medium relative z-10 leading-relaxed">
                                    "This work serves as a cornerstone for students seeking to understand the deep intersections of tradition and modern thought."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 px-8">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-slate-900 mb-10 pb-6 border-b border-slate-100">About this Work</h2>
                    <div className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed">
                        <p>{book.description || 'Description and background details of this sacred text will be provided by our academic department.'}</p>
                    </div>
                </div>
            </section>
        </main>
    )
}
