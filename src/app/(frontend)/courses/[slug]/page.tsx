import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { CheckCircle2, Clock, Globe, ShieldCheck } from 'lucide-react'

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    let course = null

    try {
        const payload = await getPayload({ config: configPromise })
        const result = await payload.find({
            collection: 'courses',
            where: {
                slug: { equals: slug }
            }
        })
        course = result.docs[0] || null
    } catch (error) {
        console.error('Failed to fetch course detail:', error)
    }

    if (!course) {
        return notFound()
    }

    return (
        <main className="min-h-screen bg-white">
            {/* Dynamic Header */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-slate-900 text-white">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')]"></div>
                <div className="max-w-7xl mx-auto px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                Online Program
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight">{course.title}</h1>
                            <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-xl">
                                {course.description}
                            </p>
                            <div className="flex flex-wrap gap-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/50 uppercase font-bold tracking-widest">Duration</p>
                                        <p className="font-bold">{course.duration || 'Ongoing'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                        <Globe className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/50 uppercase font-bold tracking-widest">Language</p>
                                        <p className="font-bold">English / Arabic</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-video rounded-[40px] overflow-hidden border-4 border-white/10 shadow-2xl relative">
                                {course.thumbnail ? (
                                    <Image src={typeof course.thumbnail === 'object' ? course.thumbnail.url : ''} alt={course.title} fill className="object-cover" />
                                ) : (
                                    <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                                        <ShieldCheck className="w-20 h-20 text-primary opacity-20" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Curriculum & Enrollment */}
            <section className="py-32 px-8">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-20">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100">Program Overview</h2>
                        <div className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed">
                            <p>{course.description}</p>
                        </div>

                        <h2 className="text-3xl font-bold text-slate-900 mt-20 mb-8">What You'll Learn</h2>
                        <div className="grid sm:grid-cols-2 gap-6">
                            {['Foundation of Sciences', 'Traditional Methodology', 'Modern Application', 'Spiritual Insights'].map((item, i) => (
                                <div key={i} className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                                    <p className="font-bold text-slate-800">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <aside className="relative">
                        <div className="sticky top-10 bg-white rounded-[40px] border border-slate-100 shadow-2xl p-10">
                            <div className="mb-8">
                                <p className="text-slate-500 font-bold uppercase tracking-wider text-xs mb-2">Program Tuition</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-black text-slate-900">${course.price || '0'}</span>
                                    <span className="text-slate-400 font-bold">/ Month</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Your Full Name</label>
                                    <input type="text" className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 ring-primary transition-all" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Preferred Timings</label>
                                    <select className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 ring-primary transition-all">
                                        <option>Morning (GMT+0)</option>
                                        <option>Evening (GMT+0)</option>
                                        <option>Weekends Only</option>
                                    </select>
                                </div>
                                <button className="w-full bg-secondary text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-secondary/30 transition-all active:scale-95">
                                    Book Free Trial
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    )
}
