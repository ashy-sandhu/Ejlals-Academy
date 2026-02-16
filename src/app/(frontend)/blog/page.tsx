import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, MessageCircle } from 'lucide-react'

export default async function BlogPage() {
    let posts: any = { docs: [] }
    try {
        const payload = await getPayload({ config: configPromise })
        posts = await payload.find({
            collection: 'posts',
            depth: 1,
        })
    } catch (error) {
        console.error('Failed to fetch posts:', error)
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-8">
                <header className="mb-20 text-center">
                    <h2 className="text-secondary font-bold uppercase tracking-[0.2em] text-sm mb-6">Knowledge Base</h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8">Journal of Thought</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Reflections on tradition, character building, and the journey of learning in a digital age.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-12">
                    {posts.docs.map((post: any, i: number) => (
                        <Link
                            key={post.id}
                            href={`/blog/${post.slug}`}
                            className={`group relative overflow-hidden rounded-[48px] bg-white border border-slate-200 flex flex-col ${i === 0 ? 'md:col-span-2 md:flex-row' : ''}`}
                        >
                            <div className={`relative overflow-hidden ${i === 0 ? 'md:w-3/5 aspect-[4/3] md:aspect-auto' : 'aspect-video'}`}>
                                {post.thumbnail ? (
                                    <Image
                                        src={typeof post.thumbnail === 'object' ? post.thumbnail.url : ''}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center">
                                            <ArrowRight className="text-white w-6 h-6" />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="p-10 md:p-14 flex-1 flex flex-col justify-center">
                                <div className="flex items-center gap-6 text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">
                                    <span className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> Feb 16, 2026</span>
                                    <span className="flex items-center gap-2"><MessageCircle className="w-3.5 h-3.5" /> 12 Comments</span>
                                </div>
                                <h3 className={`text-3xl font-bold text-slate-900 mb-6 group-hover:text-primary transition-colors leading-tight`}>
                                    {post.title}
                                </h3>
                                <div className="inline-flex items-center gap-3 font-bold text-primary group-hover:gap-5 transition-all">
                                    Read Article <ArrowRight className="w-5 h-5" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
