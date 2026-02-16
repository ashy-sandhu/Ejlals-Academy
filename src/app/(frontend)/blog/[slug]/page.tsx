import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react'
import Link from 'next/link'

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    let post = null

    try {
        const payload = await getPayload({ config: configPromise })
        const result = await payload.find({
            collection: 'posts',
            where: {
                slug: { equals: slug }
            }
        })
        post = result.docs[0] || null
    } catch (error) {
        console.error('Failed to fetch blog post:', error)
    }

    if (!post) {
        return notFound()
    }

    return (
        <article className="min-h-screen bg-white">
            <header className="relative pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-8">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-12 hover:-translate-x-2 transition-transform">
                        <ArrowLeft className="w-4 h-4" /> Back to Journal
                    </Link>
                    <div className="flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">
                        <span className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> Feb 16, 2026</span>
                        <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                        <span className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> Academy Editorial</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight tracking-tight mb-12">
                        {post.title}
                    </h1>
                </div>
            </header>

            <section className="max-w-6xl mx-auto px-8 mb-20">
                <div className="aspect-[21/9] rounded-[64px] overflow-hidden relative shadow-2xl border-4 border-white">
                    {post.thumbnail ? (
                        <Image src={typeof post.thumbnail === 'object' ? post.thumbnail.url : ''} alt={post.title} fill className="object-cover" />
                    ) : (
                        <div className="absolute inset-0 bg-slate-900"></div>
                    )}
                </div>
            </section>

            <section className="max-w-4xl mx-auto px-8 pb-32">
                <div className="prose prose-slate prose-xl max-w-none text-slate-600 leading-[1.8]">
                    <p className="text-2xl text-slate-900 font-medium italic mb-12 leading-relaxed">
                        "We embark on this reflection not just to look back, but to see where the light of tradition can illuminate our current challenges."
                    </p>
                    {/* Rich text content from Lexical would be rendered here */}
                    <div dangerouslySetInnerHTML={{ __html: 'Content rendering from RichText editor...' }} />
                </div>

                <div className="mt-24 pt-12 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-slate-100"></div>
                        <div>
                            <p className="font-bold text-slate-900 text-lg">Islamic Academy Editorial</p>
                            <p className="text-sm text-slate-500 font-medium">Curators of Sacred Content</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 text-primary font-bold p-4 hover:bg-primary/5 rounded-2xl transition-all">
                        <Share2 className="w-5 h-5" /> Share Reflections
                    </button>
                </div>
            </section>
        </article>
    )
}
