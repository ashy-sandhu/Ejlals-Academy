import { getPayload } from 'payload'
import configPromise from '@/payload.config'
import Link from 'next/link'
import Image from 'next/image'
import { Download, Book, User, ArrowRight } from 'lucide-react'

export default async function BooksPage() {
    let books: any[] = []
    let errorOccurred = false
    try {
        const payload = await getPayload({ config: configPromise })
        const result = await payload.find({
            collection: 'books',
            depth: 1,
        })
        books = result.docs
    } catch (error) {
        console.error('Failed to fetch books:', error)
        errorOccurred = true
    }

    return (
        <div className="min-h-screen bg-white pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-8">
                <header className="mb-20">
                    <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-6">Sacred Library</h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight">Access Eternal Wisdom</h1>
                </header>

                {errorOccurred ? (
                    <div className="bg-amber-50 border border-amber-200 p-8 rounded-[32px] text-center max-w-2xl mx-auto">
                        <h3 className="text-xl font-bold text-amber-900 mb-2">The Library is temporarily closed</h3>
                        <p className="text-amber-700">Our digital collection is undergoing maintenance. Please check back shortly.</p>
                    </div>
                ) : books.length === 0 ? (
                    <div className="text-center py-20 text-slate-500">
                        No books found in the library.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {books.map((book: any) => (
                            <div key={book.id} className="group flex flex-col h-full bg-slate-50 rounded-[40px] p-6 border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-2xl transition-all duration-500">
                                <div className="aspect-[3/4] rounded-[32px] overflow-hidden mb-8 shadow-lg relative bg-slate-200">
                                    {book.coverImage ? (
                                        <Image
                                            src={typeof book.coverImage === 'object' ? book.coverImage.url : ''}
                                            alt={book.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                                            <Book className="w-20 h-20 opacity-10" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                                        <Link
                                            href={`/books/${book.slug}`}
                                            className="w-full bg-white text-slate-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500"
                                        >
                                            View Details
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex-1 px-2">
                                    <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest mb-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                        New Release
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2 truncate group-hover:text-primary transition-colors">
                                        {book.title}
                                    </h3>
                                    <p className="text-slate-500 font-semibold text-sm flex items-center gap-2">
                                        <User className="w-3.5 h-3.5" />
                                        {book.author || 'Unknown'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
